<script setup>
import { reactive, ref } from 'vue'
import { useStudentsStore } from '@/stores/students'

const students = useStudentsStore()
const searchName = ref('')

const newStudent = reactive({
  name: '',
  id: '',
  phone: '',
  zip: '',
})

async function handleSearch() {
  const name = searchName.value.trim()
  if (!name) {
    students.error = 'Enter a student name to search.'
    students.success = ''
    return
  }

  await students.searchStudent(name)
}

async function handleDelete() {
  const name = students.student?.name
  if (!name || !window.confirm(`Delete student ${name}?`)) return

  await students.deleteStudent(name)
}

async function handleAdd() {
  const details = {
    name: newStudent.name.trim(),
    id: newStudent.id.trim(),
    phone: newStudent.phone.trim(),
    zip: newStudent.zip.trim(),
  }

  if (Object.values(details).some((value) => !value)) {
    students.error = 'Please fill in all student fields.'
    students.success = ''
    return
  }

  if (await students.addStudent(details)) {
    Object.assign(newStudent, { name: '', id: '', phone: '', zip: '' })
  }
}
</script>

<template>
  <main>
    <h1>Students</h1>

    <p v-if="students.loading" role="status">Working…</p>
    <p v-if="students.error" role="alert">{{ students.error }}</p>
    <p v-if="students.success" role="status">{{ students.success }}</p>

    <section aria-labelledby="search-heading">
      <h2 id="search-heading">Find a student</h2>
      <form @submit.prevent="handleSearch">
        <label for="student-name">Name</label>
        <input
          id="student-name"
          v-model="searchName"
          name="studentName"
          autocomplete="name"
          required
        />
        <button type="submit" :disabled="students.loading">Search</button>
      </form>

      <table v-if="students.student">
        <thead>
          <tr>
            <th>Name</th>
            <th>ID</th>
            <th>Phone</th>
            <th>ZIP</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>{{ students.student.name }}</td>
            <td>{{ students.student.id }}</td>
            <td>{{ students.student.phone }}</td>
            <td>{{ students.student.zip }}</td>
            <td>
              <button
                type="button"
                :disabled="students.loading"
                @click="handleDelete"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </section>

    <section aria-labelledby="add-heading">
      <h2 id="add-heading">Add a student</h2>
      <form @submit.prevent="handleAdd">
        <label for="add-name">Name</label>
        <input id="add-name" v-model="newStudent.name" required />

        <label for="add-id">ID</label>
        <input id="add-id" v-model="newStudent.id" required />

        <label for="add-phone">Phone</label>
        <input id="add-phone" v-model="newStudent.phone" required />

        <label for="add-zip">ZIP</label>
        <input id="add-zip" v-model="newStudent.zip" required />

        <button type="submit" :disabled="students.loading">Add student</button>
      </form>
    </section>
  </main>
</template>
