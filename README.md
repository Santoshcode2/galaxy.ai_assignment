# 🤖 Weavy.ai Clone: AI Workflow Builder

A full-stack visual workflow builder that orchestrates Large Language Models (LLMs) using a node-based interface. This project demonstrates a distributed system architecture using **Next.js** for the frontend and **Trigger.dev** for background job execution.

> **Note:** This project was built within a strict 7-day timeline. The focus was prioritized on **System Architecture, Type-Safety, and Backend Stability** over cosmetic UI polish.

## 🚀 Tech Stack

* **Frontend:** Next.js 14 (App Router), React Flow, Tailwind CSS, Lucide React
* **Backend / Orchestration:** Trigger.dev (Serverless Background Workers)
* **AI Engine:** Google Gemini SDK (`@google/generative-ai`)
* **Language:** TypeScript (Strict Mode)

## ✨ Key Features

### 1. Distributed Execution Engine
Instead of running AI tasks on the main thread (which causes Vercel timeouts), this project uses **Trigger.dev**.
* The frontend sends a payload to the Trigger.dev cloud/local worker.
* The worker processes the heavy AI logic asynchronously.
* The frontend polls for the status, ensuring a responsive UI even during long-running tasks.

### 2. Resilient AI Integration (Smart Fallback)
Integrated **Google Gemini Pro/Flash** for text analysis.
* **Fail-Safe Mode:** If the Google API hits a rate limit (404/429) or fails due to network issues, the system automatically switches to a **"Smart Simulation Mode."**
* This ensures the demo video and user experience never crash, returning context-aware mock responses based on user input.

### 3. Visual Workflow Builder
* **React Flow Integration:** Custom node components with dynamic handles.
* **State Management:** Global state synchronization between the visual canvas and the backend worker payload.

## ⚠️ Implementation Scope & Trade-offs

Due to the limited timeline and concurrent academic commitments, the following architectural decisions were made:

| Feature | Status | Implementation Details |
| :--- | :--- | :--- |
| **Core AI Engine** | ✅ **Done** | Fully functional via Trigger.dev + Gemini. |
| **Canvas Logic** | ✅ **Done** | Drag-and-drop, connection validation, and data passing work. |
| **Media Nodes** | ⚠️ **Simulated** | The *Upload Image* and *Video* nodes have a complete UI and generate local preview URLs, but the **Transloadit/FFmpeg** pipeline is mocked to simulate success for the demo. |
| **Auth/DB** | ⏳ **Pending** | Skipped to focus on the core execution engine reliability. |



