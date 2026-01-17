import { fallbackMessages } from './fallbackMessages'

const API_KEY = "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" // Replace with your actual Groq API key

export async function getAiMessage(prompt) {
  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama3-8b-8192",
        messages: [
          { role: "system", content: "Ikaw ay isang maunawaing mental health companion na nagbibigay ng suporta sa wikang Filipino." },
          { role: "user", content: prompt }
        ]
      })
    })

    const result = await response.json()

    if (result.choices && result.choices[0]?.message?.content) {
      return result.choices[0].message.content
    }

    throw new Error("Invalid AI response")

  } catch (error) {
    console.warn("AI API failed, using fallback:", error)
    return fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)]
  }
}