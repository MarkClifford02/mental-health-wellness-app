<template>
  <nav class="navbar">
    <router-link to="/" class="nav-link">Home</router-link>
    <span>|</span>
    <router-link to="/breathing" class="nav-link">Breathing</router-link>
    <span>|</span>
    <router-link to="/wellness" class="nav-link">Wellness</router-link>
    <span>|</span>
    <router-link to="/ai-support" class="nav-link">AI Support</router-link>
  </nav>
</template>

<style scoped>
.navbar {
  background: rgba(0, 0, 0, 0.6);
  padding: 20px;
  text-align: center;
  backdrop-filter: blur(10px);
  border-bottom: 2px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 0 20px rgba(0, 255, 255, 0.2);
}

.nav-link {
  color: #00e0ff;
  text-decoration: none;
  font-weight: bold;
  font-size: 1.1rem;
  margin: 0 10px;
  transition: color 0.3s ease, text-shadow 0.3s ease;
}

.nav-link:hover {
  color: #ffffff;
  text-shadow: 0 0 10px #00e0ff, 0 0 20px #00e0ff;
}

span {
  color: #00e0ff;
  margin: 0 5px;
}
</style>