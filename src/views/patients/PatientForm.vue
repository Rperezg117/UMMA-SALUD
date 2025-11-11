<template>
  <v-container class="pa-6" fluid>
    <v-card elevation="2" class="pa-6 rounded-lg">
      <v-card-title class="text-h6 font-weight-medium mb-4">
        {{ isEdit ? 'Editar paciente' : 'Registrar nuevo paciente' }}
      </v-card-title>

      <v-form v-model="isValid" @submit.prevent="handleSubmit">
        <v-row dense>
          <v-col cols="12" md="4">
            <v-text-field v-model="form.nombre" label="Nombre" :rules="[r.required]" />
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field v-model="form.apellido_paterno" label="Apellido paterno" :rules="[r.required]" />
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field v-model="form.apellido_materno" label="Apellido materno" />
          </v-col>

          <v-col cols="12" sm="6" md="3">
            <v-select v-model="form.sexo" :items="['M', 'F']" label="Sexo" :rules="[r.required]" />
          </v-col>
          <v-col cols="12" sm="6" md="3">
            <v-text-field v-model="form.edad" label="Edad" type="number" :rules="[r.required]" />
          </v-col>
          <v-col cols="12" sm="6" md="3">
            <v-text-field v-model="form.telefono" label="Teléfono" type="tel" />
          </v-col>
          <v-col cols="12" sm="6" md="3">
            <v-text-field v-model="form.correo" label="Correo electrónico" type="email" />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field v-model="form.curp" label="CURP" />
          </v-col>
          <v-col cols="12" md="6">
            <v-select
              v-model="form.tipo_sangre"
              :items="['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']"
              label="Tipo de sangre"
            />
          </v-col>

          <v-col cols="12">
            <v-text-field v-model="form.direccion" label="Dirección" />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field v-model="form.alergias" label="Alergias" />
          </v-col>
          <v-col cols="12" md="6">
            <v-select
              v-model="form.area_atencion"
              :items="['Odontología', 'Fisioterapia', 'Nutrición', 'Psicología']"
              label="Área de atención"
              :rules="[r.required]"
            />
          </v-col>

          <v-col cols="12">
            <v-textarea v-model="form.antecedentes_medicos" label="Antecedentes médicos" rows="3" />
          </v-col>
        </v-row>

        <div class="d-flex justify-end mt-4">
          <v-btn color="secondary" variant="outlined" class="mr-2" @click="router.push({ name: 'patients' })">
            Cancelar
          </v-btn>
          <v-btn color="primary" type="submit">
            {{ isEdit ? 'Guardar cambios' : 'Registrar paciente' }}
          </v-btn>
        </div>
      </v-form>
    </v-card>
  </v-container>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const router = useRouter()

const isValid = ref(false)
const isEdit = !!route.params.id

const r = {
  required: (v: any) => !!v || 'Campo requerido',
}

const form = reactive({
  id: '',
  nombre: '',
  apellido_paterno: '',
  apellido_materno: '',
  sexo: '',
  edad: '',
  telefono: '',
  correo: '',
  curp: '',
  direccion: '',
  tipo_sangre: '',
  alergias: '',
  antecedentes_medicos: '',
  area_atencion: '',
  fecha_registro: new Date().toISOString().split('T')[0],
})

// Cargar paciente al editar
onMounted(async () => {
  if (isEdit) {
    const { data } = await axios.get(`/api/pacientes/${route.params.id}`)
    Object.assign(form, data)
  }
})

async function handleSubmit() {
  if (!isValid.value) return

  try {
    if (isEdit) {
      await axios.put(`/api/pacientes/${form.id}`, form)
    } else {
      await axios.post('/api/pacientes', form)
    }
    router.push({ name: 'patients' })
  } catch (e) {
    console.error('Error al guardar paciente:', e)
  }
}
</script>
