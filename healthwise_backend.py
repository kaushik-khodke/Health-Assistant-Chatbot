#!/usr/bin/env python3
"""
HealthWise Pro Backend API
Flask backend with Gemini AI integration for chat, voice, and file processing
"""

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import sqlite3
import uuid
import logging
import os
import re
from dotenv import load_dotenv
import google.generativeai as genai
from PIL import Image
import io
import base64
import PyPDF2

# Load env
load_dotenv()

# Logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Flask app
app = Flask(__name__, static_folder=".", static_url_path="")
CORS(app)

# Database
DATABASE = 'healthwise.db'

# Gemini config
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    logger.error("❌ GEMINI_API_KEY not set in .env")
else:
    genai.configure(api_key=GEMINI_API_KEY)
    gemini_model = genai.GenerativeModel("gemini-2.5-flash")
    gemini_vision_model = genai.GenerativeModel("gemini-2.5-flash")

# DB helper
class HealthWiseDatabase:
    def __init__(self, db_path: str = DATABASE):
        self.db_path = db_path
        self.init_database()

    def init_database(self):
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute('''
                    CREATE TABLE IF NOT EXISTS chat_history (
                        id TEXT PRIMARY KEY,
                        user_id TEXT,
                        message TEXT,
                        response TEXT,
                        format TEXT,
                        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                    )
                ''')
                conn.commit()
                logger.info("✅ Database initialized")
        except Exception as e:
            logger.error(f"DB init error: {e}")

    def save_chat(self, user_id, message, response, format_type='bullets'):
        chat_id = str(uuid.uuid4())
        try:
            with sqlite3.connect(self.db_path) as conn:
                cursor = conn.cursor()
                cursor.execute(
                    "INSERT INTO chat_history (id, user_id, message, response, format) VALUES (?, ?, ?, ?, ?)",
                    (chat_id, user_id, message, response, format_type)
                )
                conn.commit()
                return chat_id
        except Exception as e:
            logger.error(f"DB save error: {e}")
            return None

db = HealthWiseDatabase()

# Gemini assistant
class AIHealthAssistant:
    def __init__(self):
        self.available = GEMINI_API_KEY is not None

    def generate_response(self, message: str, format_type: str = 'bullets', context: dict = None) -> dict:
        if not self.available:
            return {
                "response": "⚠️ Gemini API not configured.",
                "format": format_type,
                "confidence": 0,
                "structured_data": {}
            }
        
        try:
            # Build context-aware prompt
            context_info = ""
            if context:
                if context.get('selected_disease'):
                    context_info += f"\nUser is asking about: {context['selected_disease']}"
                if context.get('selected_symptoms'):
                    context_info += f"\nReported symptoms: {', '.join(context['selected_symptoms'])}"
                if context.get('stage'):
                    context_info += f"\nCondition stage: {context['stage']}"
            
            # Format-specific prompts
            if format_type == 'bullets':
                prompt = f"""You are HealthWise Pro AI Health Assistant.
{context_info}

Provide a clear, empathetic health response in BULLET POINT format.

Rules:
- Use clear, organized bullet points
- Group related information under section headers
- Keep each bullet concise (1-2 sentences max)
- Use simple, non-technical language
- Always remind to consult healthcare professionals for medical decisions

User Question: {message}

Format your response with clear sections like:
**Section Name:**
- Bullet point 1
- Bullet point 2

IMPORTANT: Always remind users to consult healthcare professionals."""

            elif format_type == 'flashcards':
                prompt = f"""You are HealthWise Pro AI Health Assistant.
{context_info}

Create FLASHCARDS for the health information requested.

Rules:
- Create 3-5 flashcards
- Each flashcard has a Question (front) and Answer (back)
- Questions should be clear and direct
- Answers should be informative but concise (2-3 sentences)
- For health advice, create flashcards with:
  * Green cards (DO's): Recommended actions/behaviors
  * Red cards (DON'Ts): Things to avoid
- There always be atleast 2 DON'Ts in red flashcards
- Include both types when relevant

User Question: {message}

Format as JSON array:
[
  {{"id": "1", "type": "do", "question": "What should I do?", "answer": "Recommended action..."}},
  {{"id": "2", "type": "dont", "question": "What should I avoid?", "answer": "Things to avoid..."}}
]"""

            else:  # mixed format
                prompt = f"""You are HealthWise Pro AI Health Assistant.
{context_info}

Provide health information in MIXED format (bullets + flashcards).

User Question: {message}

First provide 3-4 key bullet points for quick overview.
Then create 2-3 flashcards for detailed information.

Format response with both sections clearly separated."""

            response = gemini_model.generate_content(prompt)
            reply = response.text.strip()
            
            # Parse and structure the response
            structured_data = self._parse_response(reply, format_type)
            confidence = self._calculate_confidence(reply)
            
            return {
                "response": reply,
                "format": format_type,
                "confidence": confidence,
                "structured_data": structured_data
            }
            
        except Exception as e:
            logger.error(f"Gemini error: {e}")
            return {
                "response": "⚠️ Sorry, I couldn't generate a response right now.",
                "format": format_type,
                "confidence": 0,
                "structured_data": {}
            }

    def process_image(self, image_data: bytes, question: str = "") -> dict:
        """Process image with Gemini Vision"""
        if not self.available:
            return {"response": "⚠️ Gemini API not configured.", "confidence": 0}
        
        try:
            image = Image.open(io.BytesIO(image_data))
            prompt = f"""Analyze this health-related image. 
{question if question else 'Describe what you see and any health insights.'}

Provide information in a helpful, empathetic way.
Remind the user to consult healthcare professionals for medical advice."""

            response = gemini_vision_model.generate_content([prompt, image])
            return {
                "response": response.text.strip(),
                "confidence": 0.8
            }
        except Exception as e:
            logger.error(f"Image processing error: {e}")
            return {"response": "Error processing image.", "confidence": 0}

    def process_pdf(self, pdf_data: bytes, question: str = "") -> dict:
        """Extract and analyze PDF content"""
        try:
            pdf_reader = PyPDF2.PdfReader(io.BytesIO(pdf_data))
            text = ""
            for page in pdf_reader.pages:
                text += page.extract_text()
            
            # Limit text length
            text = text[:4000]
            
            prompt = f"""Analyze this health document content:

{text}

{question if question else 'Summarize the key health information.'}

Provide a helpful, organized response."""

            response = gemini_model.generate_content(prompt)
            return {
                "response": response.text.strip(),
                "confidence": 0.75
            }
        except Exception as e:
            logger.error(f"PDF processing error: {e}")
            return {"response": "Error processing PDF.", "confidence": 0}

    def _parse_response(self, reply: str, format_type: str) -> dict:
        """Parse Gemini response into structured data"""
        structured = {}
        
        if format_type == 'bullets':
            sections = {}
            current_section = "Main"
            current_bullets = []
            
            lines = reply.split('\n')
            for line in lines:
                line = line.strip()
                if line.startswith('**') and line.endswith('**'):
                    if current_bullets:
                        sections[current_section] = current_bullets
                    current_section = line.strip('*:')
                    current_bullets = []
                elif line.startswith('•') or line.startswith('-') or line.startswith('*'):
                    bullet = line.lstrip('•-* ').strip()
                    if bullet:
                        current_bullets.append(bullet)
            
            if current_bullets:
                sections[current_section] = current_bullets
            
            structured['sections'] = sections
            
        elif format_type == 'flashcards':
            # Try to parse JSON flashcards
            try:
                import json
                # Extract JSON from response
                json_match = re.search(r'\[[\s\S]*\]', reply)
                if json_match:
                    flashcards = json.loads(json_match.group())
                    structured['flashcards'] = flashcards
                else:
                    # Fallback: create basic flashcards
                    structured['flashcards'] = self._create_fallback_flashcards(reply)
            except:
                structured['flashcards'] = self._create_fallback_flashcards(reply)
        
        elif format_type == 'mixed':
            # Parse both bullets and flashcards
            structured['bullets'] = []
            structured['flashcards'] = []
            
            # Simple parsing for mixed format
            lines = reply.split('\n')
            for line in lines:
                if line.startswith('•') or line.startswith('-'):
                    structured['bullets'].append(line.lstrip('•-* ').strip())
        
        return structured

    def _create_fallback_flashcards(self, text: str) -> list:
        """Create basic flashcards from text"""
        sentences = [s.strip() for s in text.split('.') if len(s.strip()) > 20]
        flashcards = []
        
        for i, sentence in enumerate(sentences[:5]):
            card_type = "do" if i % 2 == 0 else "dont"
            flashcards.append({
                "id": str(i + 1),
                "type": card_type,
                "question": f"Health Tip {i + 1}",
                "answer": sentence
            })
        
        return flashcards

    def _calculate_confidence(self, reply: str) -> float:
        """Calculate confidence score based on response quality"""
        score = 0.7  # Base score
        
        if len(reply) > 100:
            score += 0.1
        if any(word in reply.lower() for word in ['recommend', 'suggest', 'advise']):
            score += 0.1
        if 'consult' in reply.lower() or 'doctor' in reply.lower():
            score += 0.1
        
        return min(score, 1.0)

assistant = AIHealthAssistant()

# ---------------- API ROUTES ---------------- #

@app.route("/api/chat", methods=["POST"])
def chat():
    try:
        data = request.get_json()
        user_id = data.get("user_id", "guest")
        message = data.get("message", "").strip()
        format_type = data.get("format", "bullets")
        context = data.get("context", {})
        
        if not message:
            return jsonify({"success": False, "error": "Empty message"}), 400

        result = assistant.generate_response(message, format_type, context)
        db.save_chat(user_id, message, result['response'], format_type)

        return jsonify({
            "success": True,
            "response": result['response'],
            "format": result['format'],
            "confidence": result['confidence'],
            "structured_data": result['structured_data'],
            "timestamp": ""
        })
    except Exception as e:
        logger.error(f"/api/chat error: {e}")
        return jsonify({"success": False, "error": str(e)}), 500

@app.route("/api/process_image", methods=["POST"])
def process_image():
    try:
        if 'image' not in request.files:
            return jsonify({"success": False, "error": "No image provided"}), 400
        
        image_file = request.files['image']
        question = request.form.get('question', '')
        
        image_data = image_file.read()
        result = assistant.process_image(image_data, question)
        
        return jsonify({
            "success": True,
            "response": result['response'],
            "confidence": result['confidence']
        })
    except Exception as e:
        logger.error(f"/api/process_image error: {e}")
        return jsonify({"success": False, "error": str(e)}), 500

@app.route("/api/process_pdf", methods=["POST"])
def process_pdf():
    try:
        if 'pdf' not in request.files:
            return jsonify({"success": False, "error": "No PDF provided"}), 400
        
        pdf_file = request.files['pdf']
        question = request.form.get('question', '')
        
        pdf_data = pdf_file.read()
        result = assistant.process_pdf(pdf_data, question)
        
        return jsonify({
            "success": True,
            "response": result['response'],
            "confidence": result['confidence']
        })
    except Exception as e:
        logger.error(f"/api/process_pdf error: {e}")
        return jsonify({"success": False, "error": str(e)}), 500

# Serve frontend
@app.route("/")
def index():
    return send_from_directory(".", "index.html")

@app.route("/<path:path>")
def static_files(path):
    return send_from_directory(".", path)

@app.route("/favicon.ico")
def favicon():
    return "", 204

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=3000, debug=True)