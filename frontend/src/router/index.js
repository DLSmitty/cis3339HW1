import { createRouter, createWebHistory } from 'vue-router'
import StudentsView from '@/views/studentsView.vue'
import CoursesView from '@/views/coursesView.vue'
import EnrollmentsView from '@/views/enrollmentView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/app/students' },
    { path: '/app/students', component: StudentsView },
    { path: '/app/courses', component: CoursesView },
    { path: '/app/enrollments', component: EnrollmentsView },
  ],
})

export default router
