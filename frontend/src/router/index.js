import { createRouter, createWebHistory } from 'vue-router'
import StudentsView from '@/views/studentsView.vue'
import CoursesView from '@/views/coursesView.vue'
import EnrollmentsView from '@/views/enrollmentView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/students' },
    { path: '/students', component: StudentsView },
    { path: '/courses', component: CoursesView },
    { path: '/enrollments', component: EnrollmentsView },
  ],
})

export default router
