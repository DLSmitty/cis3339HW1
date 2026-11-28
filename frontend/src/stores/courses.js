import { defineStore } from 'pinia'
import { ref } from 'vue'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || ''

async function errorMessage(response) {
  try {
    const body = await response.json()
    return body.error || 'The request failed.'
  } catch {
    return 'The request failed.'
  }
}

export const useCoursesStore = defineStore('courses', () => {
  const courses = ref([])
  const loading = ref(false)
  const error = ref('')
  const success = ref('')

  function clearMessages() {
    error.value = ''
    success.value = ''
  }

  async function loadCourses({ preserveMessages = false } = {}) {
    if (!preserveMessages) clearMessages()
    loading.value = true

    try {
      const response = await fetch(`${API_BASE_URL}/courses`)
      if (!response.ok) throw new Error(await errorMessage(response))
      courses.value = await response.json()
    } catch (err) {
      success.value = ''
      error.value = err instanceof Error
        ? err.message
        : 'Could not load courses.'
    } finally {
      loading.value = false
    }
  }

  async function addCourse(courseId, courseName) {
    clearMessages()
    loading.value = true

    try {
      const response = await fetch(`${API_BASE_URL}/add-course`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ courseId, courseName }),
      })

      if (response.status === 409) {
        error.value = 'That course ID is already in use.'
        return false
      }

      if (!response.ok) throw new Error(await errorMessage(response))

      success.value = 'Course added successfully.'
      await loadCourses({ preserveMessages: true })
      return true
    } catch (err) {
      error.value = err instanceof Error
        ? err.message
        : 'Could not add course.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function deleteCourse(courseId) {
    clearMessages()
    loading.value = true

    try {
      const response = await fetch(
        `${API_BASE_URL}/courses/${encodeURIComponent(courseId)}`,
        { method: 'DELETE' },
      )

      if (!response.ok) throw new Error(await errorMessage(response))

      success.value = 'Course deleted successfully.'
      await loadCourses({ preserveMessages: true })
      return true
    } catch (err) {
      error.value = err instanceof Error
        ? err.message
        : 'Could not delete course.'
      return false
    } finally {
      loading.value = false
    }
  }

  return {
    courses,
    loading,
    error,
    success,
    clearMessages,
    loadCourses,
    addCourse,
    deleteCourse,
  }
})
