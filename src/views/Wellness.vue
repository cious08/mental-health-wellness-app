<template>
  <section class="wellness">
    <div class="hero">
      <h2>Daily Wellness Tips</h2>
      <p>Discover simple practices to improve your well-being.</p>
    </div>

    <div class="tips">
      <div class="card" v-for="(tip, index) in wellnessTips" :key="index">
        <h3>{{ tip.title }}</h3>
        <p>{{ tip.description }}</p>
      </div>
    </div>

    <div class="quote">
      <p>"Wellness is the complete integration of body, mind, and spirit."</p>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const wellnessTips = ref([
  {
    title: '🌞 Morning Routine',
    description: 'Start your day with 5 minutes of mindful breathing and a glass of water.'
  },
  {
    title: '🥗 Healthy Eating',
    description: 'Include more fruits and vegetables in your meals to boost energy.'
  },
  {
    title: '🏃 Stay Active',
    description: 'Take short walks or stretch breaks throughout the day.'
  },
  {
    title: '🛌 Rest Well',
    description: 'Aim for 7–8 hours of sleep to recharge your body and mind.'
  }
])
</script>

<style scoped>
.wellness {
  text-align: center;
  padding: 2rem;
}

.hero {
  background: linear-gradient(135deg, #9c27b0, #e1bee7);
  color: white;
  padding: 2rem;
  border-radius: 12px;
  margin-bottom: 2rem;
}

.tips {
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
  width: 220px;
  text-align: center;
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-5px);
}

.quote {
  margin-top: 2rem;
  font-style: italic;
  color: #6a1b9a;
}
</style>
