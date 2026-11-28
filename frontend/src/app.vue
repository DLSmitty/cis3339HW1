<template>
  <div class="app-shell">
    <a class="skip-link" href="#main-content">Skip to main content</a>

    <header class="app-header">
      <div class="header-content">
        <div class="brand-mark" aria-hidden="true">SM</div>
        <div class="brand-copy">
          <p>Student services</p>
          <h1>Student Management</h1>
        </div>

        <nav class="main-navigation" aria-label="Main navigation">
          <RouterLink to="/app/students">Students</RouterLink>
          <RouterLink to="/app/courses">Courses</RouterLink>
          <RouterLink to="/app/enrollments">Enrollments</RouterLink>
        </nav>
      </div>
    </header>

    <div id="main-content" class="app-content">
      <RouterView />
    </div>

    <footer class="app-footer">
      Student Management System
    </footer>
  </div>
</template>

<style>
:root {
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont,
    "Segoe UI", sans-serif;
  color: #172b4d;
  background: #f3f6fb;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  --color-ink: #172b4d;
  --color-muted: #60718b;
  --color-brand: #2457a7;
  --color-brand-dark: #193f7c;
  --color-border: #dce4ef;
  --color-surface: #fff;
  --shadow-card: 0 8px 24px rgb(23 43 77 / 6%);
}

* {
  box-sizing: border-box;
}

body {
  min-width: 320px;
  min-height: 100vh;
  margin: 0;
  background:
    radial-gradient(ellipse at 10% 0%, rgb(221 234 255 / 55%), transparent 34rem),
    #f3f6fb;
}

button,
input,
select {
  font: inherit;
}

button,
a,
input,
select {
  -webkit-tap-highlight-color: transparent;
}

button,
input,
select,
a {
  outline-offset: 3px;
}

:focus-visible {
  outline: 3px solid #78a8f4;
}

.app-shell {
  min-height: 100vh;
}

.skip-link {
  position: absolute;
  z-index: 2;
  top: 0.75rem;
  left: 0.75rem;
  padding: 0.7rem 1rem;
  transform: translateY(-160%);
  border-radius: 0.5rem;
  background: var(--color-ink);
  color: #fff;
}

.skip-link:focus {
  transform: translateY(0);
}

.app-header {
  border-bottom: 1px solid rgb(255 255 255 / 14%);
  background: linear-gradient(115deg, #173765, #2457a7);
  color: #fff;
  box-shadow: 0 8px 24px rgb(23 43 77 / 12%);
}

.header-content {
  display: flex;
  width: min(1120px, calc(100% - 3rem));
  min-height: 94px;
  align-items: center;
  gap: 0.9rem;
  margin: 0 auto;
}

.brand-mark {
  display: grid;
  width: 44px;
  height: 44px;
  flex: 0 0 auto;
  place-items: center;
  border: 1px solid rgb(255 255 255 / 35%);
  border-radius: 13px;
  background: rgb(255 255 255 / 12%);
  font-size: 0.86rem;
  font-weight: 800;
  letter-spacing: 0.08em;
}

.brand-copy p,
.brand-copy h1 {
  margin: 0;
}

.brand-copy p {
  margin-bottom: 0.18rem;
  color: #c8d8f3;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.brand-copy h1 {
  color: #fff;
  font-size: 1.15rem;
  letter-spacing: -0.02em;
}

.main-navigation {
  display: flex;
  align-self: stretch;
  align-items: center;
  gap: 0.3rem;
  margin-left: auto;
}

.main-navigation a {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  padding: 0 1rem;
  border-radius: 0.65rem;
  color: #e4edfc;
  font-size: 0.92rem;
  font-weight: 650;
  text-decoration: none;
  transition: background-color 140ms ease, color 140ms ease;
}

.main-navigation a:hover {
  background: rgb(255 255 255 / 12%);
  color: #fff;
}

.main-navigation a.router-link-active {
  background: #fff;
  color: var(--color-brand-dark);
}

.app-content {
  width: min(1000px, calc(100% - 3rem));
  min-height: calc(100vh - 160px);
  margin: 0 auto;
  padding: 2.5rem 0 3rem;
}

main {
  display: grid;
  gap: 1.25rem;
}

main > h1 {
  margin: 0;
  color: var(--color-ink);
  font-size: clamp(1.7rem, 3vw, 2.15rem);
  letter-spacing: -0.045em;
  line-height: 1.15;
}

.page-intro {
  margin: -0.75rem 0 0.25rem;
  color: var(--color-muted);
  line-height: 1.6;
}

section {
  min-width: 0;
  padding: clamp(1rem, 3vw, 1.5rem);
  border: 1px solid var(--color-border);
  border-radius: 1rem;
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

section h2 {
  margin: 0 0 1.1rem;
  color: var(--color-ink);
  font-size: 1.1rem;
  letter-spacing: -0.02em;
}

form {
  display: grid;
  max-width: 620px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: 0.65rem 1rem;
}

label {
  color: #354966;
  font-size: 0.88rem;
  font-weight: 650;
}

input,
select {
  width: 100%;
  min-height: 44px;
  padding: 0.65rem 0.75rem;
  border: 1px solid #cbd6e5;
  border-radius: 0.6rem;
  background: #fff;
  color: var(--color-ink);
  transition: border-color 140ms ease, box-shadow 140ms ease;
}

input::placeholder {
  color: #8795a9;
}

input:focus,
select:focus {
  border-color: #5c8fdb;
  box-shadow: 0 0 0 3px rgb(92 143 219 / 16%);
  outline: none;
}

button {
  display: inline-flex;
  min-height: 44px;
  width: fit-content;
  align-items: center;
  justify-content: center;
  padding: 0.65rem 1rem;
  border: 1px solid var(--color-brand);
  border-radius: 0.6rem;
  background: var(--color-brand);
  color: #fff;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 700;
  transition: background-color 140ms ease, border-color 140ms ease,
    transform 140ms ease;
}

button:hover:not(:disabled) {
  transform: translateY(-1px);
  border-color: var(--color-brand-dark);
  background: var(--color-brand-dark);
}

button:disabled {
  cursor: wait;
  opacity: 0.62;
}

.button-secondary {
  border-color: var(--color-border);
  background: #f7f9fc;
  color: #354966;
}

.button-secondary:hover:not(:disabled) {
  border-color: #b7c5d8;
  background: #edf2f8;
  color: var(--color-ink);
}

.button-danger {
  border-color: #f0c4c4;
  background: #fff7f7;
  color: #a42b32;
}

.button-danger:hover:not(:disabled) {
  border-color: #a42b32;
  background: #a42b32;
  color: #fff;
}

.feedback,
.empty-state {
  margin: 0;
  padding: 0.8rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 0.65rem;
  background: #fff;
  color: #40536e;
  font-size: 0.92rem;
  line-height: 1.5;
}

.feedback-loading {
  border-color: #c7d9f5;
  background: #f1f6ff;
  color: #214f91;
}

.feedback-success {
  border-color: #bfe2d1;
  background: #f0faf5;
  color: #17613c;
}

.feedback-error {
  border-color: #f0c4c4;
  background: #fff4f3;
  color: #8e252b;
}

.table-wrapper {
  width: 100%;
  margin-top: 1rem;
  overflow-x: auto;
  border: 1px solid var(--color-border);
  border-radius: 0.7rem;
}

table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

th,
td {
  padding: 0.8rem 1rem;
  border-bottom: 1px solid #e8edf4;
  vertical-align: middle;
}

th {
  background: #f6f8fc;
  color: #4a5e79;
  font-size: 0.76rem;
  font-weight: 750;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

td {
  color: #253955;
  font-size: 0.92rem;
}

tbody tr:last-child td {
  border-bottom: 0;
}

td button {
  min-height: 38px;
  padding: 0.45rem 0.75rem;
}

ul {
  display: grid;
  gap: 0.6rem;
  margin: 1rem 0 0;
  padding: 0;
  list-style: none;
}

li {
  padding: 0.85rem 1rem;
  border: 1px solid var(--color-border);
  border-radius: 0.65rem;
  background: #f8faff;
  color: #2e4564;
  line-height: 1.5;
}

.app-footer {
  padding: 1rem 1.5rem 1.5rem;
  color: #74839a;
  font-size: 0.8rem;
  text-align: center;
}

@media (max-width: 640px) {
  .header-content {
    width: min(100% - 2rem, 1120px);
    min-height: auto;
    flex-wrap: wrap;
    gap: 0.65rem;
    padding-top: 1rem;
  }

  .brand-mark {
    width: 40px;
    height: 40px;
  }

  .brand-copy h1 {
    font-size: 1rem;
  }

  .main-navigation {
    width: 100%;
    min-height: 52px;
    gap: 0.25rem;
    margin: 0;
  }

  .main-navigation a {
    min-height: 42px;
    flex: 1;
    justify-content: center;
    padding: 0 0.4rem;
    font-size: 0.85rem;
  }

  .app-content {
    width: calc(100% - 2rem);
    min-height: calc(100vh - 185px);
    padding-top: 1.6rem;
  }

  form {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.45rem;
  }

  form button {
    margin-top: 0.35rem;
  }

  th,
  td {
    padding: 0.7rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
</style>
