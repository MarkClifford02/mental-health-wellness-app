<template>
  <div class="home-container">
    <div class="welcome-card">
      <h1>Welcome to the Mental Health & Wellness Companion</h1>
      <p>Your journey to calm, clarity, and care begins here.</p>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
  animation: pulseBackground 12s ease infinite;
}

@keyframes pulseBackground {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

.welcome-card {
  background: rgba(255, 255, 255, 0.08);
  border: 2px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(12px);
  padding: 50px;
  border-radius: 25px;
  text-align: center;
  color: #ffffff;
  box-shadow: 0 0 40px rgba(0, 224, 255, 0.3);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.welcome-card:hover {
  transform: scale(1.03);
  box-shadow: 0 0 60px rgba(0, 224, 255, 0.5);
}

.welcome-card h1 {
  font-size: 2.8rem;
  margin-bottom: 20px;
  text-shadow: 0 0 12px #00e0ff;
}

.welcome-card p {
  font-size: 1.2rem;
  color: #e0f7fa;
}
</style>