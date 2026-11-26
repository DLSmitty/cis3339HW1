import { defineStore } from 'pinia'
import { ref } from 'vue'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

async function readError(response) {
  try {
    const body = await response.json()
    return body.error || 'The request failed.'
  } catch {
    return 'The request failed.'
  }
}

export const useEnrollmentsStore = defineStore('enrollments', () => {
  const students = ref([])
  const courses = ref([])
  const enrolledStudents = ref([])
  const loading = ref(false)
  const error = ref('')
  const success = ref('')

  function clearMessages() {
    error.value = ''
    success.value = ''
  }

  async function loadOptions() {
    clearMessages()
    loading.value = true

    try {
      const [studentsResponse, coursesResponse] = await Promise.all([
        fetch(`${API_BASE_URL}/students`),
        fetch(`${API_BASE_URL}/courses`),
      ])

      if (!studentsResponse.ok) {
        throw new Error(await readError(studentsResponse))
      }
      if (!coursesResponse.ok) {
        throw new Error(await readError(coursesResponse))
      }

      ;[students.value, courses.value] = await Promise.all([
        studentsResponse.json(),
        coursesResponse.json(),
      ])
    } catch (err) {
      error.value = err instanceof Error
        ? err.message
        : 'Could not load students and courses.'
    } finally {
      loading.value = false
    }
  }

  async function enrollStudent(studentId, courseId) {
    clearMessages()
    loading.value = true

    try {
      const response = await fetch(`${API_BASE_URL}/enrollments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId, courseId }),
      })

      if (!response.ok) {
        throw new Error(await readError(response))
      }

      success.value = 'Student enrolled successfully.'
      return true
    } catch (err) {
      error.value = err instanceof Error
        ? err.message
        : 'Could not enroll student.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function loadEnrolledStudents(courseId) {
    clearMessages()
    enrolledStudents.value = []

    if (!courseId) return

    loading.value = true

    try {
      const response = await fetch(
        `${API_BASE_URL}/courses/${encodeURIComponent(courseId)}/students`,
      )

      if (!response.ok) {
        throw new Error(await readError(response))
      }

      enrolledStudents.value = await response.json()
    } catch (err) {
      error.value = err instanceof Error
        ? err.message
        : 'Could not load enrolled students.'
    } finally {
      loading.value = false
    }
  }

  return {
    students,
    courses,
    enrolledStudents,
    loading,
    error,
    success,
    clearMessages,
    loadOptions,
    enrollStudent,
    loadEnrolledStudents,
  }
})
