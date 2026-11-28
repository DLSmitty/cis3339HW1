<script setup>
import { reactive, ref } from 'vue'
import FeedbackMessage from '@/components/FeedbackMessage.vue'
import SectionCard from '@/components/SectionCard.vue'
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
    <p class="page-intro">
      Find student records or add a new student to your directory.
    </p>

    <FeedbackMessage
      v-if="students.loading"
      type="loading"
      message="Working…"
    />
    <FeedbackMessage
      v-if="students.error"
      type="error"
      :message="students.error"
    />
    <FeedbackMessage
      v-if="students.success"
      type="success"
      :message="students.success"
    />

    <SectionCard title="Find a student" heading-id="search-heading">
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

      <div v-if="students.student" class="table-wrapper">
        <table>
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
                  class="button-danger"
                  :disabled="students.loading"
                  @click="handleDelete"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </SectionCard>

    <SectionCard title="Add a student" heading-id="add-heading">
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
    </SectionCard>
  </main>
</template>
