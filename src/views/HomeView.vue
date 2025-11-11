<template>
  <v-row>
    <v-col cols="12">
      <v-card class="pa-6">
        <div class="text-h5 text-center font-weight-bold mb-2">Bienvenido a UMMA Salud</div>
        <div class="text-body-2 text-center">Plataforma académica para gestionar pacientes, citas, historiales y reportes.</div>
      </v-card>
    </v-col>

    <v-col cols="12" md="4">
      <v-card color="primary" class="pa-5">
        <div class="text-h6 font-weight-bold mb-2">Registro de Pacientes</div>
        <div class="text-body-2 mb-4">Captura y edita fichas clínicas por carrera.</div>
        <v-btn to="/pacientes" variant="flat" color="secondary">Ir a Pacientes</v-btn>
      </v-card>
    </v-col>

    <v-col cols="12" md="4">
      <v-card class="pa-5">
        <div class="text-h6 font-weight-bold mb-2">Reportes</div>
        <div class="text-body-2 mb-4">Filtra por rango de fechas y carrera.</div>
        <v-btn to="/reportes" variant="tonal">Ver Reportes</v-btn>
      </v-card>
    </v-col>

    <v-col cols="12" md="4">
      <v-card class="pa-5">
        <div class="text-h6 font-weight-bold mb-2">Citas</div>
        <div class="text-body-2 mb-4">Agenda y consulta disponibilidad (placeholder).</div>
        <v-btn variant="text" disabled>Próx. versión</v-btn>
      </v-card>
    </v-col>
  </v-row>
</template>
