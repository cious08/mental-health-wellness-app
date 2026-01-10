<template>
  <section class="breathing">
    <div class="hero">
      <h2>🌬️ Guided Breathing Exercise</h2>
      <p>Follow along to relax, reduce stress, and find your calm.</p>
    </div>

    <div class="exercise">
      <div class="circle" :class="phase"></div>
      <p class="instruction">{{ instruction }}</p>
      <button @click="startExercise" v-if="!running">Start Exercise</button>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const instruction = ref('Press start to begin breathing exercise')
const phase = ref('')
const running = ref(false)

function startExercise() {
  running.value = true
  let steps = [
    { text: '🌬️ Inhale deeply...', class: 'inhale' },
    { text: '⏸️ Hold your breath...', class: 'hold' },
    { text: '😌 Exhale slowly...', class: 'exhale' }
  ]
  let index = 0

  function nextStep() {
    const step = steps[index]
    instruction.value = step.text
    phase.value = step.class
    index = (index + 1) % steps.length
    setTimeout(nextStep, 4000) // 4 seconds per step
  }

  nextStep()
}
</script>

<style scoped>
.breathing {
  text-align: center;
  padding: 2rem;
  font-family: 'Segoe UI', sans-serif;
  background: linear-gradient(135deg, #ede7f6, #f3e5f5);
  min-height: 100vh;
}

.hero {
  margin-bottom: 2rem;
  background: linear-gradient(135deg, #9c27b0, #e1bee7);
  color: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 6px 15px rgba(0,0,0,0.2);
}

.exercise {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.circle {
  width: 180px;
  height: 180px;
  border-radius: 50%;
  margin: 1rem;
  background: #f3e5f5;
  transition: all 4s ease;
  box-shadow: 0 0 25px rgba(156, 39, 176, 0.4);
}

.circle.inhale {
  transform: scale(1.4);
  background: #9c27b0;
}

.circle.hold {
  transform: scale(1.2);
  background: #ab47bc;
}

.circle.exhale {
  transform: scale(0.9);
  background: #e1bee7;
}

.instruction {
  font-size: 1.4rem;
  margin: 1rem 0;
  color: #4a148c;
  font-weight: 500;
}

button {
  background: #9c27b0;
  color: white;
  border: none;
  padding: 0.8rem 1.8rem;
  border-radius: 25px;
  cursor: pointer;
  font-weight: bold;
  font-size: 1rem;
  box-shadow: 0 4px 10px rgba(156, 39, 176, 0.3);
  transition: all 0.3s ease;
}

button:hover {
  background: #7b1fa2;
  transform: scale(1.05);
}
</style>
