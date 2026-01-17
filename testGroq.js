// testGroq.js
import 'dotenv/config'   // or require('dotenv').config() if using CommonJS

const API_KEY = process.env.GROQ_API_KEY

async function runTest() {
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "user", content: "Give a short calming message for someone feeling stressed." }
        ]
      })
    })

    const result = await response.json()
    console.log("Full result:", result)
    console.log("AI message:", result.choices?.[0]?.message?.content)
  } catch (err) {
    console.error("Error calling Groq API:", err)
  }
}

runTest()
