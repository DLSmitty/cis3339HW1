import { defineStore } from 'pinia'
import { ref } from 'vue'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000'

async function readError(response) {
  try {
    const body = await response.json()
    return body.error || 'The request failed.'
  } catch {
    return 'The request failed.'
  }
}

export const useStudentsStore = defineStore('students', () => {
  const student = ref(null)
  const loading = ref(false)
  const error = ref('')
  const success = ref('')

  function clearMessages() {
    error.value = ''
    success.value = ''
  }

  async function searchStudent(name) {
    clearMessages()
    loading.value = true
    student.value = null

    try {
      const response = await fetch(`${API_BASE_URL}/find-student`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      })

      if (response.status === 404) {
        error.value = 'Cannot find the student.'
        return
      }
      if (!response.ok) {
        throw new Error(await readError(response))
      }

      student.value = await response.json()
    } catch (err) {
      error.value = err instanceof Error
        ? err.message
        : 'An error occurred while searching for the student.'
    } finally {
      loading.value = false
    }
  }

  async function deleteStudent(name) {
    clearMessages()
    loading.value = true

    try {
      const response = await fetch(`${API_BASE_URL}/delete-student`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      })

      if (response.status === 404) {
        error.value = 'Student not found or already deleted.'
        return false
      }
      if (!response.ok) {
        throw new Error(await readError(response))
      }

      student.value = null
      success.value = 'Student deleted successfully.'
      return true
    } catch (err) {
      error.value = err instanceof Error
        ? err.message
        : 'An error occurred while deleting the student.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function addStudent(details) {
    clearMessages()
    loading.value = true

    try {
      const response = await fetch(`${API_BASE_URL}/add-student`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(details),
      })

      if (!response.ok) {
        throw new Error(await readError(response))
      }

      success.value = 'Student added successfully!'
      return true
    } catch (err) {
      error.value = err instanceof Error
        ? err.message
        : 'An error occurred while adding the student.'
      return false
    } finally {
      loading.value = false
    }
  }

  return {
    student,
    loading,
    error,
    success,
    clearMessages,
    searchStudent,
    deleteStudent,
    addStudent,
  }
})
