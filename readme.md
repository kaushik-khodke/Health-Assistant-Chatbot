🧠 HealthWise Pro
AI-Powered Multilingual Health Advisory Platform

HealthWise Pro is a modern, AI-driven web platform designed to provide reliable, accessible, and personalized health guidance. It guides users through a structured consultation-like flow—from language selection to AI-generated insights—while breaking language barriers and reducing misinformation.

⚠️ Disclaimer: HealthWise Pro does not replace professional medical advice. It provides general health information only and encourages users to consult qualified healthcare professionals.

🔍 Overview

HealthWise Pro is a Progressive Web Application (PWA) that uses ChatGPT-powered AI to assist users in understanding diseases, symptoms, and preventive healthcare measures. The platform focuses on education, awareness, and early guidance, not diagnosis.

It is designed to be:

Multilingual (English + Hindi)
Mobile-first
Accessible
Ethical
Lightweight
Privacy-focused

❗ Problem Statement

Many people rely on the internet for medical information, but face several issues:

❌ Misinformation from unreliable sources

🌍 Language barriers

🧩 Lack of structured guidance

💸 Limited access to healthcare professionals

📉 Low health awareness

This often leads to confusion, panic, or unsafe self-diagnosis.

✅ Solution

HealthWise Pro solves these challenges by offering:
A step-by-step guided health flow
AI-powered explanations in simple language
Multilingual support
Visual severity indicators
Preventive care focus
Ethical AI usage with disclaimers
Instead of diagnosing, it educates, informs, and guides responsibly.

✨ Key Features

🌐 Multilingual Support (English & Hindi)
🤖 AI Health Assistant (ChatGPT Integration)
🔎 Disease & Symptom-Based Search
🎙️ Voice Input Support
🩺 Severity Assessment (Mild / Moderate / Severe)
🌿 Remedies (Ayurvedic + Home-based)
🛡️ Prevention & Lifestyle Tips
📊 Health Monitoring Guidance
📱 PWA Support (Installable, Offline-ready)
♿ Accessibility-first UI
🌙 Dark/Light Mode


🔄 Project Flow

Language Selection

English / Hindi / Santhali / Prakrit

Disease / Symptom Selection

Search by disease or symptoms

Category browsing

Voice input

Recent history

Stage Assessment

Mild
Moderate
Severe

AI confidence indicator

Information Type Selection

Constraints (food & physical)

Remedies

Prevention

Lifestyle

Nutrition

Monitoring

Results Display

AI-generated insights

Safety notes

Medical disclaimers

Restart / Save / Share


🛠️ Technology Stack
Frontend

HTML5 – Semantic markup
CSS3 – Animations, glassmorphism, responsive layout
JavaScript (ES6+) – Logic, state handling, interactions

Google Gemini API – AI responses & health insights

Web APIs

Speech Recognition API

Text-to-Speech API

Camera API (Placeholder)

PWA

Service Workers

Web App Manifest

Data Storage

JSON (Disease database)

LocalStorage (User preferences)


🧩 System Architecture
User Interface (HTML/CSS/JS)
        ↓
User Input Handler
        ↓
Disease/Symptom Database (JSON)
        ↓
AI Engine (Gemini API)
        ↓
Result Generator
        ↓
Output UI + Safety Disclaimer


🤖 AI Integration

The platform integrates Gemini as a health assistant.

Responsibilities of AI:
Explain symptoms in simple language
Provide preventive tips
Suggest lifestyle improvements
Offer general wellness guidance
Identify emergency-like scenarios
Ask clarifying questions
AI Safety Rules:
No diagnosis
No prescriptions
No medical claims
Always show disclaimers


♿ Accessibility & UX

HealthWise Pro is built with inclusivity in mind:
Keyboard navigation
ARIA labels
Screen-reader friendly
High-contrast mode
Scalable fonts
Mobile-first design
Minimal cognitive load


🔐 Security & Privacy

No medical diagnosis storage
No sensitive data collection
HTTPS-based architecture
API key protection
Consent-first design
Ethical AI guidelines


⚙️ Installation & Setup
git clone https://github.com/kaushik-khodke/Health-Assistant-Chatbot.git
cd Health-Assistant-Chatbot
pip install -r requirements.txt
pip install -r requirements-dev.txt
python healthwise_backend.py

Note: For AI features, you must add your OpenAI API key securely.

🧪 Usage

Select language
Enter symptoms or choose a disease
Select severity
Choose information type
View AI-generated health guidance
Restart or explore more


🚀 Future Enhancements

Wearable device integration
Telemedicine video calls
User health profiles
Prescription scanning
Smart reminders
Cloud sync
Regional language support
Emergency auto-detection

⚖️ Ethical Guidelines

No medical diagnosis
No false claims
Transparent AI usage
User safety first
Professional consultation encouraged

🤝 Contributing

Contributions are welcome!
Fork the repo
Create a new branch
Make changes
Submit a pull request