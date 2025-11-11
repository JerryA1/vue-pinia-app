<script setup lang="ts">
import { watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import LoadingModal from "@/shared/components/LoadingModal.vue";
import useClient from "@/clients/composables/useClient";

const route = useRoute();
const router = useRouter();
// const queryClient = useQueryClient();

const {
  isLoading,
  client,
  isError,
  clientMutation,
  updateClient,
  isUpdating,
  isUpdatingSuccess,
} = useClient(+route.params.id!);

// const updateClient = async (updatedClient: Client): Promise<Client> => {
//   // await new Promise((resolve) => setTimeout(resolve, 2000));

//   const { data } = await clientsApi.patch<Client>(`/clients/${updatedClient.id}`, updatedClient);

//   // const queries = queryClient.getQueryCache().findAll({ queryKey: ['clients?_page='], exact: false });
//   // console.log(queries);
//   // queries.forEach(query => query.reset());
//   // queries.forEach(query => query.fetch());

//   return data;
// };

// const clientMutation = useMutation({ mutationFn: updateClient });

watch(clientMutation.isSuccess, () => {
  setTimeout(() => {
    clientMutation.reset();
  }, 2000);
});

watch(isError, () => {
  if (isError.value) {
    router.replace("/clients");
  }
});
</script>

<template>
  <h3 v-if="isUpdating">Guardando...</h3>
  <h3 v-if="isUpdatingSuccess">Guardado con éxito!</h3>

  <LoadingModal v-if="isLoading" />

  <div v-if="client">
    <h1>{{ client.name }}</h1>

    <form @submit.prevent="updateClient(client)">
      <input type="text" placeholder="Nombre del cliente" v-model="client.name" />
      <br />
      <input type="text" placeholder="Dirección" v-model="client.address" />
      <br />

      <button type="submit" :disabled="isUpdating">Guardar</button>
    </form>
  </div>

  <code>{{ client }}</code>
</template>

<style scoped>
input {
  width: 100%;
  padding: 5px 10px;
  margin-bottom: 10px;
}

button {
  margin-bottom: 10px;
}
</style>
