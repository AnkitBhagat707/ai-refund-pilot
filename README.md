# 🤖 AI Refund Pilot

An AI-powered customer support assistant that automates e-commerce refund decisions using **LangGraph**, **LangChain**, **Groq LLM**, **Next.js**, and **TypeScript**.

The application validates refund requests based on predefined business policies, explains its reasoning, and generates a professional customer response.

---

# ✨ Features

- 🤖 AI-powered refund assistant
- 🧠 LangGraph agent workflow
- ⚡ Groq LLM integration
- 📦 Order lookup
- 👤 Customer lookup
- 📋 Refund policy evaluation
- 💬 Chat interface
- 📝 Agent reasoning panel
- ✅ Final refund decision
- ⏳ Loading state
- ⌨️ Enter-to-send support
- 🔄 Auto-scrolling chat
- 🛡️ Error handling

---

# 🛠 Tech Stack

## Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS

## AI

- LangGraph
- LangChain
- Groq

## Validation

- Zod

---

# 📂 Project Structure

```text
app/
 ├── api/
 │    └── chat/
 │         └── route.ts
 │
 ├── page.tsx
 │
agent/
 ├── graph.ts
 ├── workflow.ts
 ├── state.ts
 ├── prompts.ts
 └── extractOrder.ts
 │
components/
 ├── chat/
 ├── dashboard/
 ├── layout/
 └── ui/
 │
data/
 │
tools/
 │
types/
 │
lib/
```

---

# 🧠 LangGraph Workflow

```text
User Request
      │
      ▼
Extract Order ID
      │
      ▼
Find Order
      │
      ▼
Find Customer
      │
      ▼
Refund Policy Check
      │
      ▼
Groq LLM
      │
      ▼
Reasoning + Decision
      │
      ▼
Frontend Response
```

---

# 🚀 Getting Started

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Open

```
http://localhost:3000
```

---

# 📡 API

## POST

```
/api/chat
```

### Request

```json
{
  "message": "I want refund for ORD-1004"
}
```

### Response

```json
{
  "success": true,
  "data": {
    "reasoning": [
      "...",
      "...",
      "..."
    ],
    "decision": "REJECTED",
    "finalResponse": "..."
  }
}
```

---

# 📷 Screenshots

Add screenshots here after deployment.

- Home Screen
- Chat Interface
- Agent Reasoning
- Final Decision

---

# 🔮 Future Improvements

- Authentication
- Database integration
- Real order management
- Admin dashboard
- Email notifications
- Multi-language support
- Human escalation workflow

---

# 👨‍💻 Author

**Ankit Raj**

- GitHub: https://github.com/AnkitBhagat707
- Portfolio: https://ankit-portfolio-pi-one.vercel.app/

---

# 📄 License

This project was built for learning and technical assessment purposes.