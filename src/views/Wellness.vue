<template>
  <div class="wellness-container">
    <div class="wellness-card">
      <h1>Wellness Tips</h1>
      <p>Discover helpful tips and practices to support your mental and emotional well-being.</p>
    </div>
  </div>
</template>

<style scoped>
.wellness-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #1a2a6c, #b21f1f, #fdbb2d);
  background-size: 400% 400%;
  animation: gradientShift 15s ease infinite;
}

@keyframes gradientShift {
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

.wellness-card {
  background: rgba(255, 255, 255, 0.08);
  border: 2px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(12px);
  padding: 40px;
  border-radius: 20px;
  text-align: center;
  color: #ffffff;
  box-shadow: 0 0 30px rgba(255, 255, 255, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.wellness-card:hover {
  transform: scale(1.03);
  box-shadow: 0 0 50px rgba(255, 255, 255, 0.4);
}

.wellness-card h1 {
  font-size: 2.5rem;
  margin-bottom: 15px;
  text-shadow: 0 0 10px #ffcc00;
}

.wellness-card p {
  font-size: 1.1rem;
  color: #fff9e6;
}
</style>