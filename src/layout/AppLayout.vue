<template>
  <v-layout class="h-screen">
    <v-app-bar app flat density="comfortable" color="surface">
      <v-app-bar-nav-icon class="d-lg-none" @click="drawer = !drawer" />
      <TopBar />
    </v-app-bar>

    <v-navigation-drawer
      v-model="drawer"
      app
      color="surface"
      :permanent="lgAndUp" 
      :rail="lgAndUp"           
      expand-on-hover
      width="280"
    >
      <v-list density="compact" nav>
        <v-list-item :to="{ name: 'home' }" prepend-icon="mdi-home" title="Inicio" />
        <v-list-item :to="{ name: 'patients' }" prepend-icon="mdi-account-multiple" title="Pacientes" />
        <v-list-item :to="{ name: 'reports' }" prepend-icon="mdi-chart-bar" title="Reportes" />
      </v-list>
    </v-navigation-drawer>

    <v-main>
      <router-view />
    </v-main>
  </v-layout>
</template>

<script setup lang="ts">
import TopBar from '@/components/TopBar.vue'
import { ref } from 'vue'
import { useDisplay } from 'vuetify'

const { lgAndUp } = useDisplay()
const drawer = ref(true) // abierto por defecto en desktop
</script>
