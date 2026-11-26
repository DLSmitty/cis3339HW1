<template>
  <div>
    <header>
      <h1>Student Management System</h1>

      <nav aria-label="Main navigation">
        <RouterLink to="/students">Students</RouterLink>
        <RouterLink to="/courses">Courses</RouterLink>
        <RouterLink to="/enrollments">Enrollments</RouterLink>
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
