# 🧠 Running GPT-OSS-20B locally and connecting with Node.js

This guide walks you through installing the GPT-OSS-20B model locally using [Ollama](https://ollama.com), and connecting it to a local Node.js app using the OpenAI SDK.

<img src="/assets/gpt-oss.svg" alt="gpt-oss" />

---

## ✅ 1. Install Ollama

Ollama makes it easy to run large language models locally on your machine.

👉 Install Ollama for your OS from: [https://ollama.com/download](https://ollama.com/download)

<details>
    <summary>Check  Ollama version</summary>
    <img src="/assets/ollama-version.png" alt="ollama-version" />
</details>

---

## 📦 2. Install GPT-OSS 20B

Once Ollama is installed, follow these steps to install the GPT-OSS 20B model:

1. Go to the GPT-OSS 20B model page on Hugging Face:  
   [https://huggingface.co/openai/gpt-oss-20b](https://huggingface.co/openai/gpt-oss-20b)  
   Review the model card for details and requirements.

2. Install the model using Ollama in your terminal:

   ```bash
   ollama pull gpt-oss:20b
   ```

---

## 🚀 3. Run the Model

You can run the model in two ways:

### a. From Terminal:

```bash
ollama run gpt-oss:20b
```

<details>
    <summary>From Terminal</summary>
    <img src="/assets/ollama-terminal.png" alt="ollama-terminal" />
</details>

### b. Using Ollama Desktop App:

Open the Ollama app and select or launch the `gpt-oss:20b` model from the interface.

<details>
    <summary>From Desktop app</summary>
    <img src="/assets/ollama-desktop.png" alt="ollama-desktop" />
</details>

---

## 🔗 4. Connect local GPT-OSS-20B to a Local Node.js App

Ollama provides an OpenAI-compatible API on `http://localhost:11434`. You can use the official OpenAI SDK to connect.

### 🛠️ Setup in Node.js

1. Setup the project

```bash
bun init -y
```

2. Install the OpenAI SDK:

```bash
bun install openai
```

3. In your Node.js code:

```js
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
```

4. Run app

```bash
bun run index.ts
```

> ⚠️ Note: Even though `apiKey` is required by the SDK, Ollama does not enforce API authentication, so you can use any placeholder value.

 <details>
    <summary>Output</summary>
    <img src="/assets/ollama-nodejs.png" alt="ollama-desktop" />
</details>

---

## 🧹 5. Remove the Model (Optional)

If you want to free up disk space, you can remove the model:

```bash
ollama rm gpt-oss:20b
```

---

Enjoy running large-scale LLMs locally! 🎉
