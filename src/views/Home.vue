<template>
  <section class="home">
    <div class="hero">
      <h1>Welcome to the Mental Health & Wellness Companion</h1>
      <p>Begin your journey toward mindfulness, balance, and emotional well-being.</p>
      <button @click="explore">Explore Wellness</button>
    </div>

    <div class="features">
      <div class="card">
        <h2>🌬️ Breathing</h2>
        <p>Guided exercises to help you relax and reduce stress.</p>
      </div>
      <div class="card">
        <h2>🌿 Wellness</h2>
        <p>Practical tips and strategies for everyday well-being.</p>
      </div>
      <div class="card">
        <h2>🤖 AI Support</h2>
        <p>Chat with your AI companion for encouragement and guidance.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
function explore() {
  alert('Explore more features by navigating through the menu!')
}
</script>

<style scoped>
.home {
  text-align: center;
  padding: 2rem;
}

.hero {
  background: linear-gradient(135deg, #9c27b0, #e1bee7);
  color: white;
  padding: 3rem;
  border-radius: 12px;
  margin-bottom: 2rem;
}

.hero h1 {
  margin-bottom: 1rem;
}

.hero button {
  background: white;
  color: #9c27b0;
  border: none;
  padding: 0.7rem 1.5rem;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.3s ease;
}

.hero button:hover {
  background: #f3e5f5;
}

.features {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.card {
  background: #f3e5f5;
  border: 2px solid #9c27b0;
  border-radius: 10px;
  padding: 1.5rem;
  width: 250px;
  text-align: center;
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
}
</style>
