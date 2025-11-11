import { computed, ref, watch } from "vue";
import { useMutation, useQuery } from "@tanstack/vue-query";
import type { Client } from "@/clients/interfaces/client";
import clientsApi from "@/api/clients-api";

const getClient = async (id: number): Promise<Client> => {
  const { data } = await clientsApi.get<Client>(`/clients/${id}`);
  return data;
};

const updateClient = async (updatedClient: Client): Promise<Client> => {
  const { data } = await clientsApi.patch<Client>(`/clients/${updatedClient.id}`, updatedClient);
  return data;
};

const useClient = (id: number) => {
  const client = ref<Client>();

  const clientMutation = useMutation({ mutationFn: updateClient });

  const { isLoading, data, isError } = useQuery({
    queryKey: ["client", id],
    queryFn: () => getClient(id),
    retry: false,
  });

  watch(
    data,
    () => {
      if (data.value) client.value = { ...data.value };
    },
    { immediate: true }
  );

  return {
    client,
    clientMutation,
    isError,
    isLoading,

    // Method
    updateClient: clientMutation.mutate,
    isUpdating: computed(() => clientMutation.isPending.value),
    isUpdatingSuccess: computed(() => clientMutation.isSuccess.value),
    isErrorUpdating: computed(() => clientMutation.isError.value),
  };
};

export default useClient;
