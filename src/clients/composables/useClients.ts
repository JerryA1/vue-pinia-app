import { useQuery } from "@tanstack/vue-query";
import { computed, watch } from "vue";
import { storeToRefs } from "pinia";
import clientsApi from "@/api/clients-api";
import type { Client, TopLevel } from "@/clients/interfaces/client";
import { useClientStore } from "@/store/clients";

const getClients = async (page: number): Promise<Client[]> => {
  // await new Promise(resolve => setTimeout(resolve, 1500));

  const { data } = await clientsApi.get<TopLevel>(`/clients?_page=${page}`);
  return data.data;
};

const useClients = () => {
  const store = useClientStore();
  const { currentPage, clients, totalPages } = storeToRefs(store);

  const { data, isLoading } = useQuery({
    queryKey: ["clients?_page=", currentPage],
    queryFn: () => getClients(currentPage.value),
    // staleTime: 1000 * 60
  });

  watch(
    data,
    (newClients) => {
      if (newClients) {
        store.setClients(newClients);
      }
    },
    { immediate: true }
  );

  return {
    // Properties
    isLoading,
    clients,
    currentPage,
    totalPages,

    // Methods
    getPage(page: number) {
      store.setCurrentPage(page);
    },

    // Getters
    totalPageNumbers: computed(() => [...new Array(totalPages.value)].map((v, i) => i + 1)),
  };
};

export default useClients;
