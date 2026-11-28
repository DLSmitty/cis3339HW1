<script setup>
import { onMounted, reactive } from 'vue'
import { useCoursesStore } from '@/stores/courses'

const store = useCoursesStore()

const form = reactive({
  courseId: '',
  courseName: '',
})

onMounted(() => {
  store.loadCourses()
})

async function handleAddCourse() {
  store.clearMessages()

  const courseId = form.courseId.trim()
  const courseName = form.courseName.trim()

  if (!courseId || !courseName) {
    store.error = 'Course ID and course name are required.'
    return
  }

  if (await store.addCourse(courseId, courseName)) {
    form.courseId = ''
    form.courseName = ''
  }
}

async function handleDeleteCourse(course) {
  if (window.confirm(`Delete course ${course.courseName}?`)) {
    await store.deleteCourse(course.courseId)
  }
}
</script>

<template>
  <main>
    <h1>Courses</h1>
    <p class="page-intro">
      Create and manage the courses available for student enrollment.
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
      <h2>Add a course</h2>

      <form @submit.prevent="handleAddCourse">
        <label for="course-id">Course ID</label>
        <input id="course-id" v-model="form.courseId" required />

        <label for="course-name">Course name</label>
        <input id="course-name" v-model="form.courseName" required />

        <button type="submit" :disabled="store.loading">Add course</button>
      </form>
    </section>

    <section>
      <h2>All courses</h2>

      <button
        type="button"
        class="button-secondary"
        :disabled="store.loading"
        @click="store.loadCourses"
      >
        Refresh
      </button>

      <p
        v-if="!store.loading && !store.error && store.courses.length === 0"
        class="empty-state"
        role="status"
      >
        No courses found.
      </p>

      <div v-else-if="store.courses.length" class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Course ID</th>
              <th>Course name</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="course in store.courses" :key="course.courseId">
              <td>{{ course.courseId }}</td>
              <td>{{ course.courseName }}</td>
              <td>
                <button
                  type="button"
                  class="button-danger"
                  :disabled="store.loading"
                  @click="handleDeleteCourse(course)"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </main>
</template>
