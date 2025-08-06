import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: "ollama",
  baseURL: "http://localhost:11434/v1",
});

async function chat(prompt: string) {
  const response = await openai.chat.completions.create({
    model: "gpt-oss:20b",
    messages: [
      { role: "system", content: "You are a helpful coding assistant." },
      { role: "user", content: prompt },
    ],
    temperature: 1,
  });

  console.log("GPT-oss says:", response.choices[0].message.content);
}

chat("Write a JavaScript program to generate fibonacci series.");
