<template>
<v-card>
<v-card-title class="d-flex justify-space-between align-center">
<div class="text-h6">Pacientes</div>
<div class="d-flex gap-2">
<v-btn :to="{ name: 'patient-new' }" color="secondary" prepend-icon="mdi-plus">Nuevo</v-btn>
</div>
</v-card-title>


<v-card-text>
<v-row class="mb-4" dense>
<v-col cols="12" sm="6" md="4">
<v-text-field v-model="q" label="Buscar por nombre o CURP" prepend-inner-icon="mdi-magnify" clearable />
</v-col>
<v-col cols="12" sm="6" md="4">
<v-select v-model="carrera" :items="carreras" label="Carrera" clearable />
</v-col>
</v-row>


<v-data-table :items="filtered" :headers="headers" :items-per-page="10">
<template #item.actions="{ item }">
<v-btn :to="{ name: 'patient-edit', params: { id: item.id } }" icon="mdi-pencil" size="small" variant="text" />
<v-btn @click="askRemove(item)" icon="mdi-delete" size="small" variant="text" color="error" />
</template>
</v-data-table>
</v-card-text>
</v-card>


<ConfirmDialog v-model="confirmOpen" :message="msg" @confirm="doRemove" />
</template>


<script setup lang="ts">
import { computed, ref } from 'vue'
import { usePatients } from '../../composables/usePatients'
import ConfirmDialog from '../../components/ConfirmDialog.vue'


const { patients, remove } = usePatients()
const q = ref('')
const carrera = ref<string | null>(null)
const carreras = ['Odontología','Fisioterapia','Nutrición','Psicología']


const headers = [
{ title: 'Nombre', key: 'nombre' },
{ title: 'Apellido', key: 'apellido' },
{ title: 'Carrera', key: 'carrera' },
{ title: 'CURP', key: 'curp' },
{ title: 'Teléfono', key: 'telefono' },
{ title: 'Acciones', key: 'actions', sortable: false },
]


const filtered = computed(() => patients.value.filter(p => {
const matchQ = [p.nombre, p.apellido, p.curp].join(' ').toLowerCase().includes(q.value.toLowerCase())
const matchC = carrera.value ? p.carrera === carrera.value : true
return matchQ && matchC
}))


const confirmOpen = ref(false)
let toDelete: string | null = null
const msg = ref('¿Eliminar paciente? Esta acción no se puede deshacer.')


function askRemove(item: any) {
toDelete = item.id
confirmOpen.value = true
}
function doRemove() {
if (toDelete) remove(toDelete)
}
</script>