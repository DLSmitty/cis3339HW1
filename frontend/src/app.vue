<template>
  <div>
    <header>
      <h1>Student Management System</h1>

      <nav aria-label="Main navigation">
        <RouterLink to="/app/students">Students</RouterLink>
        <RouterLink to="/app/courses">Courses</RouterLink>
        <RouterLink to="/app/enrollments">Enrollments</RouterLink>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style>
nav {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

nav a {
  color: #2457a7;
}

nav a.router-link-active {
  font-weight: bold;
}
</style>
