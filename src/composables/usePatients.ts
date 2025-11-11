import { computed, ref, watch } from 'vue'


export type Patient = {
id: string
nombre: string
apellido: string
curp?: string
telefono?: string
correo?: string
carrera: 'Odontología' | 'Fisioterapia' | 'Nutrición' | 'Psicología'
fechaNacimiento?: string
notas?: string
// Campos clínicos mínimos por carrera (placeholder)
odontologia?: { ultimaLimpieza?: string; alergias?: string }
fisioterapia?: { diagnostico?: string; terapia?: string }
nutricion?: { imc?: number; alergias?: string }
psicologia?: { motivoConsulta?: string; antecedentes?: string }
}


const STORAGE_KEY = 'umma-salud-patients'
const _patients = ref<Patient[]>([])


function load() {
const raw = localStorage.getItem(STORAGE_KEY)
_patients.value = raw ? JSON.parse(raw) : []
}


function save() {
localStorage.setItem(STORAGE_KEY, JSON.stringify(_patients.value))
}


load()
watch(_patients, save, { deep: true })


export function usePatients() {
const patients = computed(() => _patients.value)


function upsert(p: Patient) {
const i = _patients.value.findIndex(x => x.id === p.id)
if (i === -1) _patients.value.push(p)
else _patients.value[i] = p
}


function remove(id: string) {
_patients.value = _patients.value.filter(x => x.id !== id)
}


function byId(id: string) {
return _patients.value.find(x => x.id === id)
}


return { patients, upsert, remove, byId }
}