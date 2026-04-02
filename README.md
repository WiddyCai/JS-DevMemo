# 🧠 JS-DevMemo

[**🇨🇳 简体中文**](./README_zh-CN.md) | [**🇬🇧 English**](./README.md)

**JS-DevMemo** is a local frontend learning tool transformed from `js-challenges`. It combines a **Knowledge Mindmap** with a **Spaced Repetition Flashcard System** to help you master JavaScript and frontend concepts efficiently.

## ✨ Features

* **🗺️ Knowledge Mindmap:** Visualizes the entire frontend knowledge base using `markmap`. Get a bird's-eye view of your learning progress.
* **🧠 Spaced Repetition System (SRS):** Flashcards with weighted randomization. Tag cards as "Forgot", "Blurry", or "Remembered" to automatically adjust their appearance frequency. Focus on your weak spots!
* **📂 Automated Data Extraction:** A Node.js script automatically parses `README.md` questions and code answers from the repository to generate your learning data.
* **💾 Local Persistence:** Your learning progress and card weights are saved locally via a lightweight Node.js server. No data loss upon browser refresh.

## 🛠️ Tech Stack

* **Frontend:** Vue 3, markmap-lib, markmap-view
* **Backend (Local Service):** Node.js, Express
* **Data Processing:** Regular Expressions, Node.js File System (fs)

## 🚀 Getting Started

### 1. Install Dependencies
Navigate to the root directory and install the necessary Node.js packages:
```bash
npm install express cors
```
*(Note: Ensure you also install frontend dependencies in your Vue project directory if it's separated).*

### 2. Generate Learning Data
Extract questions and answers from the local folders to generate `data.json`:
```bash
node generate-data.js
```

### 3. Start the Local Server
Start the backend service to track your learning progress (runs on `localhost:3000`):
```bash
node server.js
```

### 4. Start the Frontend App
Run your Vue application:
```bash
npm run dev
```
Open the provided local URL in your browser and start learning!

## 🤝 Acknowledgments

This project is built upon the foundational challenges provided in [js-challenges](https://github.com/sunny-117/js-challenges). Special thanks to the original author for the excellent JavaScript questions and answers.

## 📄 License

MIT License