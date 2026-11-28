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
    <h1>Enrollments</h1>
    <p class="page-intro">
      Enroll a student in a course and view each course roster.
    </p>

    <p v-if="store.loading" class="feedback feedback-loading" role="status">
      Please wait…
    </p>
    <p v-if="store.error" class="feedback feedback-error" role="alert">
      {{ store.error }}
    </p>
    <p v-if="store.success" class="feedback feedback-success" role="status">
      {{ store.success }}
    </p>

    <section>
      <h2>Enroll a student</h2>

      <form @submit.prevent="handleEnroll">
        <label for="student-select">Student</label>
        <select
          id="student-select"
          v-model="selectedStudentId"
          :disabled="store.loading || store.students.length === 0"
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
          :disabled="store.loading || store.courses.length === 0"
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

      <p
        v-if="!store.loading && !store.error && store.students.length === 0"
        class="empty-state"
        role="status"
      >
        Add a student before creating an enrollment.
      </p>
      <p
        v-if="!store.loading && !store.error && store.courses.length === 0"
        class="empty-state"
        role="status"
      >
        Add a course before creating an enrollment.
      </p>
    </section>

    <section>
      <h2>Students enrolled in a course</h2>

      <label for="list-course-select">Course</label>
      <select
        id="list-course-select"
        v-model="selectedListCourseId"
        :disabled="store.loading || store.courses.length === 0"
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
        store.enrolledStudents.length === 0"
        class="empty-state"
        role="status">
        No students are enrolled in this course.
      </p>

      <ul
        v-if="store.enrolledStudents.length"
        aria-label="Students enrolled in the selected course"
      >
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
