<template>
  <section class="ai-support">
    <h2>AI Support Chat</h2>
    <div class="chat-box">
      <div
        v-for="(msg, index) in messages"
        :key="index"
        class="message"
        :class="msg.sender"
      >
        <!-- Show profile avatar -->
        <div class="profile" v-if="msg.sender === 'ai'">
          <span class="avatar ai-avatar">🤖</span>
        </div>
        <div class="profile" v-else>
          <span class="avatar user-avatar">👤</span>
        </div>

        <!-- Message bubble -->
        <div class="bubble">
          <p>{{ msg.text }}</p>
        </div>
      </div>
    </div>

    <form @submit.prevent="sendMessage" class="chat-input">
      <input
        v-model="userInput"
        type="text"
        placeholder="Type your message..."
      />
      <button type="submit">Send</button>
    </form>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const userInput = ref('')
const messages = ref([
  { sender: 'ai', text: 'Hello! I am your AI wellness companion. How can I support you today?' }
])

function sendMessage() {
  if (!userInput.value.trim()) return

  // Add user message
  messages.value.push({ sender: 'user', text: userInput.value })

  // Simple AI response (placeholder logic)
  const reply = generateAIResponse(userInput.value)
  messages.value.push({ sender: 'ai', text: reply })

  userInput.value = ''
}

// Basic response generator (replace with real AI API later)
function generateAIResponse(input) {
  const text = input.toLowerCase()

  if (text.includes('stress') || text.includes('remove my stress')) {
    return 'Managing stress can start with simple steps: try deep breathing, take a short walk, or write down your thoughts. Practicing mindfulness daily can also help reduce stress over time.'
  } else if (text.includes('hello') || text.includes('hi')) {
    return 'Hello! It’s nice to hear from you. How are you feeling today?'
  } else if (text.includes('sad')) {
    return 'I’m sorry you’re feeling sad. Sometimes talking to someone you trust or focusing on small positive activities can help lift your mood.'
  } else if (text.includes('happy')) {
    return 'That’s wonderful! Keep nurturing the habits and connections that bring you joy.'
  } else if (text.includes('help')) {
    return 'I’m here to support you. Could you share a bit more about what kind of help you’re looking for?'
  } else if (text.includes('lonely')) {
    return 'Feeling lonely is tough. Reaching out to friends, family, or joining a community activity can help you feel more connected.'
  } else {
    return 'Thank you for sharing. Remember, small steps toward wellness make a big difference.'
  }
}
</script>

<style scoped>
.ai-support {
  max-width: 600px;
  margin: auto;
  text-align: center;
}

.chat-box {
  border: 1px solid #9c27b0;
  border-radius: 8px;
  padding: 1rem;
  height: 300px;
  overflow-y: auto;
  background: #f3e5f5;
}

.message {
  display: flex;
  align-items: flex-start;
  margin: 0.5rem 0;
}

.message.user {
  justify-content: flex-end;
}

.message.ai {
  justify-content: flex-start;
}

.profile {
  margin-right: 0.5rem;
}

.avatar {
  display: inline-block;
  width: 35px;
  height: 35px;
  border-radius: 50%;
  font-size: 20px;
  line-height: 35px;
  text-align: center;
}

.ai-avatar {
  background: #9c27b0;
  color: white;
}

.user-avatar {
  background: #e1bee7;
  color: #4a148c;
}

.bubble {
  background: #d1c4e9;
  padding: 0.5rem 1rem;
  border-radius: 10px;
  max-width: 70%;
  text-align: left;
}

.message.user .bubble {
  background: #e1bee7;
  text-align: right;
}

.chat-input {
  display: flex;
  margin-top: 1rem;
}

.chat-input input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #9c27b0;
  border-radius: 4px;
}

.chat-input button {
  margin-left: 0.5rem;
  padding: 0.5rem 1rem;
  background: #9c27b0;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
