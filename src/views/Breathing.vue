<template>
  <div class="breathing-container">
    <div class="breathing-card">
      <h1>Breathing Exercises</h1>
      <p>Follow these guided breathing techniques to help reduce stress and improve focus.</p>
    </div>
  </div>
</template>

<style scoped>
.breathing-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: radial-gradient(circle at center, #0f2027, #203a43, #2c5364);
  animation: pulse 10s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    background-size: 100% 100%;
  }
  50% {
    background-size: 110% 110%;
  }
}

.breathing-card {
  background: rgba(255, 255, 255, 0.08);
  border: 2px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(12px);
  padding: 40px;
  border-radius: 20px;
  text-align: center;
  color: #ffffff;
  box-shadow: 0 0 30px rgba(0, 224, 255, 0.3);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.breathing-card:hover {
  transform: scale(1.03);
  box-shadow: 0 0 50px rgba(0, 224, 255, 0.5);
}

.breathing-card h1 {
  font-size: 2.5rem;
  margin-bottom: 15px;
  text-shadow: 0 0 10px #00e0ff;
}

.breathing-card p {
  font-size: 1.1rem;
  color: #e0f7fa;
}
</style>