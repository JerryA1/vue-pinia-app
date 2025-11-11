<script setup lang="ts">
import ClientList from "@/clients/components/ClientList.vue";
import PaginationNumbers from "@/clients/components/PaginationNumbers.vue";
import LoadingModal from "@/shared/components/LoadingModal.vue";
import useClients from "../composables/useClients";

const { isLoading, clients, currentPage, totalPages, getPage } = useClients();
</script>

<template>
  <div>
    <h1>Listado de clientes</h1>

    <ClientList :clients="clients" />

    <PaginationNumbers
      :current-page="currentPage"
      :total-pages="totalPages"
      @page-changed="getPage"
    />

    <LoadingModal v-if="isLoading" />
  </div>
</template>
