<script setup>
import { ref } from 'vue'
import { getAiMessage } from '../services/aiService'

const userInput = ref('')
const messages = ref([])
const loading = ref(false)

const sendMessage = async () => {
  if (!userInput.value.trim()) return

  const userMessage = { sender: 'user', text: userInput.value }
  messages.value.push(userMessage)

  loading.value = true
  const aiReply = await getAiMessage(
    'Magbigay ng maikling mensaheng nakakaaliw para sa isang taong nakakaramdam ng: ' +
      userInput.value +
      '. Sagutin sa wikang Filipino.'
  )
  messages.value.push({ sender: 'ai', text: aiReply })
  userInput.value = ''
  loading.value = false
}
</script>

<template>
  <div class="ai-support-container">
    <div class="ai-chat-card">
      <h1>🤖 AI Mood Support</h1>

      <div class="chat-window">
        <div
          v-for="(msg, index) in messages"
          :key="index"
          :class="['chat-bubble', msg.sender]"
        >
          <strong v-if="msg.sender === 'user'">Ikaw:</strong>
          <strong v-else>AI:</strong>
          <p>{{ msg.text }}</p>
        </div>

        <p v-if="loading" class="loading">Nag-iisip si AI...</p>
      </div>

      <div class="chat-input-area">
        <input
          v-model="userInput"
          @keyup.enter="sendMessage"
          type="text"
          placeholder="I-type ang nararamdaman mo..."
        />
        <button @click="sendMessage">Send</button>
      </div>

      <p class="disclaimer">
        ⚠️ Hindi ito medikal na payo. Kumonsulta sa propesyonal para sa seryosong alalahanin.
      </p>
    </div>
  </div>
</template>

<style scoped>
.ai-support-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #1e3c72, #2a5298);
  animation: backgroundShift 10s ease infinite;
}

@keyframes backgroundShift {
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

.ai-chat-card {
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  padding: 30px;
  border-radius: 20px;
  color: #fff;
  width: 90%;
  max-width: 500px;
  box-shadow: 0 0 30px rgba(255, 255, 255, 0.2);
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.ai-chat-card h1 {
  font-size: 2rem;
  text-align: center;
  text-shadow: 0 0 10px #00e0ff;
}

.chat-window {
  background: rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  padding: 15px;
  height: 300px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.chat-bubble {
  padding: 10px;
  border-radius: 10px;
  max-width: 80%;
  word-wrap: break-word;
}

.chat-bubble.user {
  align-self: flex-end;
  background: rgba(0, 224, 255, 0.2);
  text-align: right;
}

.chat-bubble.ai {
  align-self: flex-start;
  background: rgba(255, 255, 255, 0.15);
}

.chat-input-area {
  display: flex;
  gap: 10px;
}

.chat-input-area input {
  flex: 1;
  padding: 10px;
  border-radius: 10px;
  border: none;
  background: rgba(255, 255, 255, 0.15);
  color: #fff;
}

.chat-input-area input::placeholder {
  color: #cceeff;
}

.chat-input-area button {
  background-color: #00e0ff;
  color: #003344;
  padding: 10px 20px;
  border: none;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
}

.loading {
  font-style: italic;
  color: #cceeff;
}

.disclaimer {
  font-size: 0.75rem;
  text-align: center;
  color: #cceeff;
}
</style>