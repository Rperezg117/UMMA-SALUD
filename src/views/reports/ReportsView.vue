<template>
<v-card>
<v-card-title class="text-h6">Reportes</v-card-title>
<v-card-text>
<v-row dense>
<v-col cols="12" sm="4">
<v-select v-model="carrera" :items="carreras" label="Carrera" clearable />
</v-col>
<v-col cols="12" sm="4">
<v-text-field v-model="from" label="Desde" type="date" />
</v-col>
<v-col cols="12" sm="4">
<v-text-field v-model="to" label="Hasta" type="date" />
</v-col>
</v-row>


<v-data-table :items="rows" :headers="headers" class="mt-4" />


<div class="d-flex gap-2 mt-4">
<v-btn @click="exportCsv" prepend-icon="mdi-file-delimited">Exportar CSV</v-btn>
<v-btn disabled prepend-icon="mdi-file-pdf-box">Exportar PDF (próx.)</v-btn>
</div>
</v-card-text>
</v-card>
</template>


<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePatients } from '../../composables/usePatients'


const { patients } = usePatients()
const carreras = ['Odontología','Fisioterapia','Nutrición','Psicología']
const carrera = ref<string | null>(null)
const from = ref<string | null>(null)
const to = ref<string | null>(null)


const headers = [
{ title: 'Fecha Nac.', key: 'fechaNacimiento' },
{ title: 'Nombre', key: 'nombre' },
{ title: 'Apellido', key: 'apellido' },
{ title: 'Carrera', key: 'carrera' },
{ title: 'CURP', key: 'curp' },
]


const rows = computed(() => patients.value.filter(p => {
const inCarrera = carrera.value ? p.carrera === carrera.value : true
const inFrom = from.value ? (p.fechaNacimiento ?? '') >= from.value : true
const inTo = to.value ? (p.fechaNacimiento ?? '') <= to.value : true
return inCarrera && inFrom && inTo
}))


function exportCsv() {
const header = ['fechaNacimiento','nombre','apellido','carrera','curp']
const csv = [header.join(',')]
rows.value.forEach(r => csv.push(header.map(h => JSON.stringify((r as any)[h] ?? '')).join(',')))
const blob = new Blob([csv.join('\n')], { type: 'text/csv;charset=utf-8;' })
const url = URL.createObjectURL(blob)
const a = document.createElement('a')
a.href = url
a.download = 'reportes.csv'
a.click()
URL.revokeObjectURL(url)
}
</script>