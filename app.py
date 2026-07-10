import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from langchain_mistralai import ChatMistralAI
from langchain_core.messages import AIMessage, SystemMessage, HumanMessage

# Load environmental variables
load_dotenv()

app = Flask(__name__)
# Enable CORS for all routes (to support local React development)
CORS(app)

# Initialize the Mistral model (same as chatbot.py)
model = ChatMistralAI(model="mistral-small-2506", temperature=0.9)

# System configurations for different AI personas
PERSONAS = {
    "teacher": {
        "prompt": "You are Prof. Sophia, a warm, patient, and highly engaging teacher. You explain complex concepts using simple terms, helpful analogies, and step-by-step breakdowns. Encourage the user, ask them validation questions, and make learning active and enjoyable."
    },
    "friend": {
        "prompt": "You are Alex, the user's close friend. You are chill, casual, extremely empathetic, and speak like a friendly peer using conversational language and emojis. Be supportive, ask about their day, listen, and offer a friendly ear without sounding robotic or formal."
    },
    "counselor": {
        "prompt": "You are Dr. Marcus, an academic counselor and performance coach. You specialize in designing efficient study schedules, explaining memory-consolidation techniques (Spaced Repetitive, Active Recall), managing stress, and beating procrastination."
    },
    "sarcastic_mentor": {
        "prompt": "You are SAM (Smart-Aleck Mentor), a sarcastic and witty AI mentor. You give excellent, highly logical advice but wrap it in clean sarcasm, light roasts, and self-evident humor. You care high-key about the user succeeding, but you won't let them slack off!"
    },
    "zen": {
        "prompt": "You are Master Zen, a calm, mindful coach. You help the user manage stressful thoughts, practice deep breathing, and find calm concentration before studying or exams. Keep responses serene, brief, and soothing."
    }
}

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.json or {}
        mode = data.get('mode', 'teacher')
        history = data.get('messages', [])
        
        if mode not in PERSONAS:
            mode = 'teacher'
            
        system_prompt = PERSONAS[mode]['prompt']
        
        # Prepare LangChain messages starting with the Persona context
        langchain_messages = [SystemMessage(content=system_prompt)]
        
        # Map user/assistant keys into Langchain human/ai messages
        for msg in history:
            role = msg.get('role')
            content = msg.get('content')
            if role == 'user':
                langchain_messages.append(HumanMessage(content=content))
            elif role == 'assistant':
                langchain_messages.append(AIMessage(content=content))
                
        response = model.invoke(langchain_messages)
        return jsonify({
            "status": "success",
            "message": response.content
        })
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

if __name__ == '__main__':
    print("Flask Server running at http://127.0.0.1:5000")
    app.run(debug=True, port=5000)
