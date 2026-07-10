# 🌌 Aether Study Guide

Aether Study Guide is a premium, AI-powered study companion chat application designed to support active learning, stress relief, and productivity. Built on a modern tech stack utilizing **React** with **Vite** for the frontend, **Flask** for the backend, and **LangChain** with **Mistral AI** to drive five unique learning personas.

---

## ✨ Features

- **🎭 Persona-Based Mentorship**: Pick an AI companion tailored for your exact study mood:
  - 🎓 **Prof. Sophia (Teacher)**: Warm and engaging tutor explaining complex concepts with simple analogies and step-by-step breakdowns.
  - 💬 **Alex (Best Friend)**: Casual, chill, and empathetic classmate to talk with, relax, or clear study stress.
  - 🧠 **Dr. Marcus (Study Counselor)**: Performance coach specialized in structured study routines, memory-consolidation strategies (Active Recall, Spaced Repetition), and anti-procrastination tips.
  - 🤖 **S.A.M. (Sarcastic Mentor)**: Witty mentor who delivers logical advice wrapped in sarcasm and light roasts to snap you out of scrolling.
  - 🧘 **Zen Master (Mindfulness)**: A serene guide that helps you practice breathing techniques and centering exercises before a big study session.
- **🎨 Glassmorphic Interface**: Dark-themed aesthetic featuring background glow highlights, animated hover effects, responsive layout, and beautiful micro-interactions (like custom emoji confetti triggers).
- **📝 Markdown Support**: Full formatting support using `react-markdown` and `remark-gfm` to clear display code blocks, lists, and bold notes.
- **⚡ Hot Reloading & Proxy Dev**: Configured with Vite proxying to route `/api` endpoint requests seamlessly to the Flask backend running locally.

---

## 📁 Project Structure

```text
Aether Study Guide/
├── app.py                      # Main Flask API Server
├── requirements.txt            # Python backend dependencies
├── .env                        # Private environment variables (API Keys)
├── .env.example                # Template for environment configuration
├── chatmodels/
│   └── chatbot.py              # CLI/Terminal based chatbot for quick testing
└── frontend/                   # React frontend application
    ├── package.json            # NPM requirements and run scripts
    ├── vite.config.js          # Vite config with API proxy to Flask
    ├── index.html              # Entry HTML document
    └── src/                    # React source code folder
        ├── main.jsx            # App entry point
        ├── App.jsx             # Main page state and layout
        ├── index.css           # Global designs, gradients, and custom animations
        ├── components/         # Modular GUI elements
        │   ├── ChatArea.jsx    # Chat message log with reset toggle
        │   ├── ChatBubble.jsx  # Individual user/bot chat bubble
        │   ├── ChatInput.jsx   # Contextual text input box
        │   ├── Sidebar.jsx     # Side picker panel for switching AI personas
        │   └── WelcomeScreen.jsx # Welcome screen with helper prompt chips
        └── config/
            └── personas.js     # Personas client definition
```

---

## 🛠️ Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Lucide Icons, Canvas Confetti, React Markdown
- **Backend**: Python, Flask, Flask-CORS, python-dotenv
- **AI Core**: LangChain, Mistral AI (`mistral-small-2506` model)

---

## 🚀 Setup & Installation

### Prerequisites
- **Node.js** (v18+ recommended)
- **Python** (v3.8+ recommended)
- **Mistral AI API Key** (Get one from [Mistral Console](https://console.mistral.ai/))

---

### 1. Backend Configuration

1. Clone or navigate to the project directory:
   ```bash
   cd "Aether Study Guide"
   ```

2. (Optional but recommended) Create and activate a virtual environment:
   ```bash
   # Windows
   python -m venv .venv
   .venv\Scripts\activate

   # macOS/Linux
   python3 -m venv .venv
   source .venv/bin/activate
   ```

3. Install the Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create your `.env` configuration file from the template:
   ```bash
   copy .env.example .env
   # Or create it manually and add your API key:
   ```
   Modify `.env` to include your valid Mistral key:
   ```env
   MISTRAL_API_KEY=your_actual_mistral_api_key
   ```

---

### 2. Frontend Configuration

1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install the node packages:
   ```bash
   npm install
   ```

---

## 🟢 Running the Application

To run the application locally, you will need to start both the Python backend server and the React frontend development server at the same time:

### Start the Backend (Flask API)
With your virtual environment activated in the project root folder:
```bash
python app.py
```
*The server will start on `http://127.0.0.1:5000`.*

### Start the Frontend (Vite server)
In the `frontend` folder:
```bash
npm run dev
```
*The React app will launch on `http://localhost:5173`. Open this URL in your web browser to start studying!*

---

## 🧪 Quick CLI Testing
If you want to quickly test the AI response in your terminal without spinning up the browser, you can run the command line chatbot:
```bash
python chatmodels/chatbot.py
```
Type `quit` to exit the CLI chat.

---

## 🔒 License
This project is open-source and available under the MIT License.
