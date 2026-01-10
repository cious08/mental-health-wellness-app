<template>
  <nav class="navbar">
    <!-- Logo -->
    <div class="logo-container">
      <img src="/logoo.png" alt="App Logo" class="logo" />
    </div>

    <!-- Links centered -->
    <div class="links">
      <router-link to="/" class="nav-link">Home</router-link>
      <router-link to="/breathing" class="nav-link">Breathing</router-link>
      <router-link to="/wellness" class="nav-link">Wellness</router-link>
      <router-link to="/ai-support" class="nav-link">AI Support</router-link>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  background-color: #f3e5f5;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  position: relative;
  border-bottom: 5px solid #9c27b0;
}

.logo-container {
  position: absolute;
  left: 1rem;
}

.logo {
  height: 80px;       /* adjust size */
  width: 80px;        /* make width equal to height */
  border-radius: 50%; /* makes it circular */
  object-fit: cover;  /* ensures the image fills the circle */
  box-shadow: 0 4px 10px rgba(0,0,0,0.2); /* optional shadow */
}

.links {
  margin: 0 auto;
  display: flex;
  gap: 40px;
}

.nav-link {
  text-decoration: none;
  font-weight: bold;
  font-size: 2rem;
  color: #6a1b9a;
  transition: color 0.3s ease, border-bottom 0.3s ease;
}

.nav-link:hover {
  color: #9c27b0;
  border-bottom: 3px solid #9c27b0;
}
</style>
