<script setup>
import { onMounted, ref } from 'vue'
import { useEnrollmentsStore } from '@/stores/enrollments'

const store = useEnrollmentsStore()
const selectedStudentId = ref('')
const selectedCourseId = ref('')
const selectedListCourseId = ref('')

onMounted(() => {
  store.loadOptions()
})

async function handleEnroll() {
  if (!selectedStudentId.value || !selectedCourseId.value) {
    store.error = 'Select both a student and a course.'
    store.success = ''
    return
  }

  const enrolled = await store.enrollStudent(
    selectedStudentId.value,
    selectedCourseId.value,
  )

  if (enrolled && selectedListCourseId.value === selectedCourseId.value) {
    await store.loadEnrolledStudents(selectedListCourseId.value)
  }
}

async function handleCourseSelection() {
  await store.loadEnrolledStudents(selectedListCourseId.value)
}
</script>

<template>
  <main>
    <h1>Enrollment Management</h1>

    <p v-if="store.loading" role="status">Please wait…</p>
    <p v-if="store.error" role="alert">{{ store.error }}</p>
    <p v-if="store.success" role="status">{{ store.success }}</p>

    <section>
      <h2>Enroll a student</h2>

      <form @submit.prevent="handleEnroll">
        <label for="student-select">Student</label>
        <select
          id="student-select"
          v-model="selectedStudentId"
          required
        >
          <option disabled value="">Select a student</option>
          <option
            v-for="student in store.students"
            :key="student.id"
            :value="student.id"
          >
            {{ student.name }} ({{ student.id }})
          </option>
        </select>

        <label for="course-select">Course</label>
        <select
          id="course-select"
          v-model="selectedCourseId"
          required
        >
          <option disabled value="">Select a course</option>
          <option
            v-for="course in store.courses"
            :key="course.courseId"
            :value="course.courseId"
          >
            {{ course.courseName }} ({{ course.courseId }})
          </option>
        </select>

        <button type="submit" :disabled="store.loading">
          Enroll student
        </button>
      </form>
    </section>

    <section>
      <h2>Students enrolled in a course</h2>

      <label for="list-course-select">Course</label>
      <select
        id="list-course-select"
        v-model="selectedListCourseId"
        @change="handleCourseSelection"
      >
        <option value="">Select a course</option>
        <option
          v-for="course in store.courses"
          :key="course.courseId"
          :value="course.courseId"
        >
          {{ course.courseName }} ({{ course.courseId }})
        </option>
      </select>

      <p v-if="selectedListCourseId && !store.loading &&
        store.enrolledStudents.length === 0">
        No students are enrolled in this course.
      </p>

      <ul v-if="store.enrolledStudents.length">
        <li
          v-for="student in store.enrolledStudents"
          :key="student.id"
        >
          {{ student.name }} — {{ student.id }} — {{ student.phone }}
        </li>
      </ul>
    </section>
  </main>
</template>
