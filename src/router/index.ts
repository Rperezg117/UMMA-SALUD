import { createRouter, createWebHistory } from 'vue-router'


const HomeView = () => import('../views/HomeView.vue')
const PatientsView = () => import('../views/patients/PatientsView.vue')
const ReportsView = () => import('../views/reports/ReportsView.vue')
const PatientForm = () => import('../views/patients/PatientForm.vue')


const routes = [
{ path: '/', name: 'home', component: HomeView },
{ path: '/pacientes', name: 'patients', component: PatientsView },
{ path: '/pacientes/nuevo', name: 'patient-new', component: PatientForm },
{ path: '/pacientes/:id', name: 'patient-edit', component: PatientForm, props: true },
{ path: '/reportes', name: 'reports', component: ReportsView },
]


export default createRouter({
history: createWebHistory(),
routes,
scrollBehavior: () => ({ top: 0 }),
})