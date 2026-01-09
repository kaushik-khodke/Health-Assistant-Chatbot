// script.js - Complete multilingual HealthWise Pro application
// Enhanced script with multilingual support for Steps 3 and 4

// Enhanced Global State
let currentScreen = 'languageScreen';
let selectedLanguage = null;
let selectedDisease = null;
let selectedStage = null;
let selectedOption = null;
let selectedSymptoms = [];
let screenHistory = [];
let soundEnabled = true;
let darkMode = false;
let particlesEnabled = true;
let accessibilityMode = false;
let recentSearches = [];
let recognition = null;
let aiChatActive = false;
let currentUserId = null;
let healthMetrics = {
    heartRate: 72,
    steps: 8459,
    sleepQuality: 87,
    waterIntake: 6,
    stressLevel: 'Low'
};

// Audio context
let audioContext = null;

// -----------------------------
// MULTILINGUAL SUPPORT FOR STEPS 3 & 4
// -----------------------------

// Step 3: Stage Selection texts per language
const stageTexts = {
    en: {
        breadcrumb: "Step 3 of 5: Stage Selection",
        title: "How severe is the problem?",
        description: "Select the intensity level for personalized recommendations",
        stages: [
            { title: "Stage 1", desc: "Mild" },
            { title: "Stage 2", desc: "Moderate" },
            { title: "Stage 3", desc: "Severe" }
        ]
    },
    hi: {
        breadcrumb: "चरण 3 में से 5: चरण चयन",
        title: "समस्या कितनी गंभीर है?",
        description: "व्यक्तिगत सुझावों के लिए तीव्रता स्तर चुनें",
        stages: [
            { title: "चरण 1", desc: "हल्का" },
            { title: "चरण 2", desc: "मध्यम" },
            { title: "चरण 3", desc: "गंभीर" }
        ]
    },
    od: {
        breadcrumb: "ପଦ 3 ର 5: ପର୍ଯ୍ୟାୟ ଚୟନ",
        title: "ସମସ୍ୟା କେତେ ଗୁରୁତର?",
        description: "ବ୍ୟକ୍ତିଗତ ପରାମର୍ଶ ପାଇଁ ତୀବ୍ରତା ଚୟନ କରନ୍ତୁ",
        stages: [
            { title: "ଷ୍ଟେପ୍ 1", desc: "ହାଲୁକା" },
            { title: "ଷ୍ଟେପ୍ 2", desc: "ମଧ୍ୟମ" },
            { title: "ଷ୍ଟେପ୍ 3", desc: "ଗମ୍ଭୀର" }
        ]
    },
    sat: {
        breadcrumb: "ᱥᱴᱮᱯ 3 ᱟᱹ 5: ᱥᱴᱮᱯ ᱠᱟᱹᱨᱩᱭ",
        title: "ᱠᱟᱹᱨᱩᱭ ᱡᱩᱨᱩᱭ ᱨᱤᱠᱷᱟᱹᱨ ᱠᱟᱴᱟᱴᱮ?",
        description: "ᱵᱟᱨᱩ ᱛᱮᱱᱟ ᱯᱷᱟᱹᱨᱮ ᱠᱟᱹᱨᱩᱭ ᱡᱩᱨᱩᱭ ᱵᱟᱹᱨᱮᱭ ᱪᱟᱞᱟᱣ",
        stages: [
            { title: "ᱥᱴᱮᱯ 1", desc: "ᱵᱷᱟᱹᱨ ᱠᱟᱴᱟᱴᱮ" },
            { title: "ᱥᱴᱮᱯ 2", desc: "ᱠᱷᱟᱹᱭᱞᱚ" },
            { title: "ᱥᱴᱮᱯ 3", desc: "ᱠᱟᱴᱮᱛᱮ ᱪᱟᱲᱤ" }
        ]
    }
};

// Step 4: Option Selection texts per language
const optionTexts = {
    en: {
        breadcrumb: "Step 4 of 5: Choose Information Type",
        title: "What do you need to know?",
        constraints: {
            title: "Constraints",
            desc: "Physical & Food Restrictions"
        },
        remedies: {
            title: "Remedies",
            desc: "Ayurvedic & Home Solutions"
        },
        prevention: "🛡️ Prevention Tips",
        lifestyle: "🏃‍♂️ Lifestyle"
    },
    hi: {
        breadcrumb: "चरण 4 में से 5: जानकारी प्रकार चुनें",
        title: "आपको क्या जानना है?",
        constraints: {
            title: "प्रतिबंध",
            desc: "शारीरिक और खाद्य प्रतिबंध"
        },
        remedies: {
            title: "उपचार",
            desc: "आयुर्वेदिक और घरेलू समाधान"
        },
        prevention: "🛡️ रोकथाम सुझाव",
        lifestyle: "🏃‍♂️ जीवनशैली"
    },
    od: {
        breadcrumb: "ପଦ 4 ର 5: ସୂଚନା ପ୍ରକାର ଚୟନ",
        title: "ଆପଣ କଣ ଜାଣିବାକୁ ଚାହାଁନ୍ତି?",
        constraints: {
            title: "ପ୍ରତିବନ୍ଧ",
            desc: "ଶାରୀରିକ ଏବଂ ଖାଦ୍ୟ ପ୍ରତିବନ୍ଧ"
        },
        remedies: {
            title: "ଉପଚାର",
            desc: "ଆୟୁର୍ବେଦିକ ଏବଂ ଘରୋଇ ସମାଧାନ"
        },
        prevention: "🛡️ ପ୍ରତିରୋଧ ପରାମର୍ଶ",
        lifestyle: "🏃‍♂️ ଜୀବନଶୈଳୀ"
    },
    sat: {
        breadcrumb: "ᱥᱴᱮᱯ 4 ᱟᱹ 5: ᱵᱟᱨᱮᱞ ᱡᱟᱱᱠᱟᱨᱤ ᱠᱟᱹᱨᱩᱭ",
        title: "ᱟᱢ ᱵᱚᱞ ᱡᱟᱱᱠᱟᱨᱤ ᱮ?",
        constraints: {
            title: "ᱠᱟᱹᱨᱩᱭ",
            desc: "ᱦᱚᱲ ᱟᱨ ᱡᱚᱢᱟᱜ ᱠᱟᱹᱨᱩᱭ"
        },
        remedies: {
            title: "ᱠᱷᱟᱹᱨ",
            desc: "ᱟᱭᱩᱨᱵᱮᱫᱤᱠ ᱟᱨ ᱚᱲᱟᱜ ᱥᱟᱢᱟᱫᱷᱟᱱ"
        },
        prevention: "🛡️ ᱯᱟᱹᱨᱢ ᱡᱩᱨᱩᱭ",
        lifestyle: "🏃‍♂️ ᱥᱮᱴᱮᱯ ᱠᱟᱹᱨᱩᱭ"
    }
};

// Functions to update Step 3 texts
function updateStageTexts() {
    if (!selectedLanguage) return;
    
    const data = stageTexts[selectedLanguage] || stageTexts['en'];
    
    const breadcrumb = document.getElementById('stageBreadcrumb');
    if (breadcrumb) breadcrumb.textContent = data.breadcrumb;
    
    const title = document.getElementById('stageTitle');
    if (title) title.textContent = data.title;
    
    const description = document.getElementById('stageDescription');
    if (description) description.textContent = data.description;
    
    data.stages.forEach((stage, index) => {
        const titleEl = document.getElementById(`stage${index + 1}Title`);
        const descEl = document.getElementById(`stage${index + 1}Desc`);
        
        if (titleEl) titleEl.textContent = stage.title;
        if (descEl) descEl.textContent = stage.desc;
    });
}

// Functions to update Step 4 texts
function updateOptionTexts() {
    if (!selectedLanguage) return;
    
    const data = optionTexts[selectedLanguage] || optionTexts['en'];
    
    const breadcrumb = document.getElementById('optionBreadcrumb');
    if (breadcrumb) breadcrumb.textContent = data.breadcrumb;
    
    const title = document.getElementById('optionTitle');
    if (title) title.textContent = data.title;
    
    const constraintsTitle = document.getElementById('constraintsTitle');
    const constraintsDesc = document.getElementById('constraintsDesc');
    if (constraintsTitle) constraintsTitle.textContent = data.constraints.title;
    if (constraintsDesc) constraintsDesc.textContent = data.constraints.desc;
    
    const remediesTitle = document.getElementById('remediesTitle');
    const remediesDesc = document.getElementById('remediesDesc');
    if (remediesTitle) remediesTitle.textContent = data.remedies.title;
    if (remediesDesc) remediesDesc.textContent = data.remedies.desc;
    
    const preventionChip = document.getElementById('preventionChip');
    if (preventionChip) preventionChip.textContent = data.prevention;
    
    const lifestyleChip = document.getElementById('lifestyleChip');
    if (lifestyleChip) lifestyleChip.textContent = data.lifestyle;
}

// -----------------------------
// UI text translations
// -----------------------------
const uiText = {
    en: {
        diseaseTitle: 'Select Disease or Problem',
        searchPlaceholder: 'Search diseases or symptoms...',
        step2: 'Step 2 of 5: Disease Selection',
        step5: 'Step 5 of 5: Results'
    },
    hi: {
        diseaseTitle: 'रोग या समस्या चुनें',
        searchPlaceholder: 'रोग या लक्षण खोजें...',
        step2: 'चरण 2 में से 5: रोग चयन',
        step5: 'चरण 5 में से 5: परिणाम'
    },
    od: {
        diseaseTitle: 'ରୋଗ କିମ୍ବା ସମସ୍ୟା ବାଛନ୍ତୁ',
        searchPlaceholder: 'ରୋଗ କିମ୍ବା ଲକ୍ଷଣ ଖୋଜନ୍ତୁ...',
        step2: 'ପଦ 2 ର 5: ରୋଗ ବାଛନ୍ତୁ',
        step5: 'ପଦ 5 ର 5: ଫଳାଫଳ'
    },
    sat: {
        diseaseTitle: 'ᱨᱚᱜ ᱟᱨ ᱥᱚᱢᱥᱤᱭᱟ ᱠᱚ ᱧᱮᱞ ᱢᱮ',
        searchPlaceholder: 'ᱨᱚᱜ ᱟᱨ ᱥᱤᱢᱯᱟᱴᱚᱢ ᱧᱮᱞ...',
        step2: 'ᱵᱚᱸᱫ 2 ᱛᱮ 5: ᱨᱚᱜ ᱧᱮᱞ',
        step5: 'ᱵᱚᱸᱫ 5 ᱛᱮ 5: ᱨᱤᱡᱟᱹᱲ'
    }
};

// -----------------------------
// Disease data
// -----------------------------
const diseaseData = {
    en: [
        { name: 'Malaria', category: 'Infectious', icon: '🦟', severity: 'High', prevalence: 'Varies' },
        { name: 'Dengue', category: 'Infectious', icon: '🦟', severity: 'High', prevalence: 'Varies' },
        { name: 'Sickle Cell Disease', category: 'Genetic', icon: '🩸', severity: 'High', prevalence: 'Varies' },
        { name: 'Tuberculosis', category: 'Infectious', icon: '🫁', severity: 'High', prevalence: 'Varies' },
        { name: 'Scrub Typhus', category: 'Infectious', icon: '🕷️', severity: 'Medium-High', prevalence: 'Varies' },
        { name: 'Leptospirosis', category: 'Infectious', icon: '🦠', severity: 'Medium', prevalence: 'Varies' },
        { name: 'Viral Hepatitis', category: 'Infectious', icon: '🧪', severity: 'High', prevalence: 'Varies' },
        { name: 'Diabetes', category: 'Metabolic', icon: '🩺', severity: 'High', prevalence: '11%' },
        { name: 'Hypertension', category: 'Cardiovascular', icon: '❤️', severity: 'High', prevalence: '25%' },
        { name: 'Migraine', category: 'Neurological', icon: '🧠', severity: 'Medium', prevalence: '15%' },
        { name: 'Asthma', category: 'Respiratory', icon: '🫁', severity: 'Medium', prevalence: '8%' },
        { name: 'Arthritis', category: 'Musculoskeletal', icon: '🦴', severity: 'Medium', prevalence: '23%' },
        { name: 'Depression', category: 'Mental Health', icon: '🧠', severity: 'High', prevalence: '12%' },
        { name: 'Anxiety', category: 'Mental Health', icon: '😰', severity: 'Medium', prevalence: '18%' },
        { name: 'Common Cold', category: 'Respiratory', icon: '🤧', severity: 'Low', prevalence: '95%' },
        { name: 'Gastritis', category: 'Digestive', icon: '🫄', severity: 'Medium', prevalence: '20%' },
        { name: 'Insomnia', category: 'Sleep Disorder', icon: '😴', severity: 'Medium', prevalence: '30%' },
        { name: 'Acne', category: 'Skin', icon: '🔴', severity: 'Low', prevalence: '85%' },
        { name: 'Hair Loss', category: 'Dermatological', icon: '💇', severity: 'Low', prevalence: '50%' },
        { name: 'Allergies', category: 'Immune System', icon: '🤧', severity: 'Medium', prevalence: '25%' },
        { name: 'Back Pain', category: 'Musculoskeletal', icon: '🦴', severity: 'Medium', prevalence: '65%' },
        { name: 'Fatigue', category: 'General', icon: '😴', severity: 'Medium', prevalence: '40%' }
    ],
    hi: [
        { name: 'मलेरिया', category: 'संक्रामक', icon: '🦟', en: 'Malaria', severity: 'High', prevalence: 'Varies' },
        { name: 'डेंगू', category: 'संक्रामक', icon: '🦟', en: 'Dengue', severity: 'High', prevalence: 'Varies' },
        { name: 'सिकल सेल डिजीज', category: 'आनुवंशिक', icon: '🩸', en: 'Sickle Cell Disease', severity: 'High', prevalence: 'Varies' },
        { name: 'टीबी (क्षय रोग)', category: 'संक्रामक', icon: '🫁', en: 'TB (Tuberculosis)', severity: 'High', prevalence: 'Varies' },
        { name: 'स्क्रब टाइफस', category: 'संक्रामक', icon: '🕷️', en: 'Scrub Typhus', severity: 'Medium-High', prevalence: 'Varies' },
        { name: 'लेप्टोस्पाइरोसिस', category: 'संक्रामक', icon: '🦠', en: 'Leptospirosis', severity: 'Medium', prevalence: 'Varies' },
        { name: 'वायरल हेपेटाइटिस', category: 'संक्रामक', icon: '🧪', en: 'Viral Hepatitis', severity: 'High', prevalence: 'Varies' },
        { name: 'मधुमेह', category: 'चयापचय', icon: '🩺', en: 'Diabetes', severity: 'High', prevalence: '11%' },
        { name: 'उच्च रक्तचाप', category: 'हृदय संबंधी', icon: '❤️', en: 'Hypertension', severity: 'High', prevalence: '25%' },
        { name: 'माइग्रेन', category: 'न्यूरोलॉजिकल', icon: '🧠', en: 'Migraine', severity: 'Medium', prevalence: '15%' },
        { name: 'दमा', category: 'श्वसन', icon: '🫁', en: 'Asthma', severity: 'Medium', prevalence: '8%' },
        { name: 'गठिया', category: 'मांसपेशी', icon: '🦴', en: 'Arthritis', severity: 'Medium', prevalence: '23%' },
        { name: 'अवसाद', category: 'मानसिक स्वास्थ्य', icon: '🧠', en: 'Depression', severity: 'High', prevalence: '12%' },
        { name: 'चिंता', category: 'मानसिक स्वास्थ्य', icon: '😰', en: 'Anxiety', severity: 'Medium', prevalence: '18%' },
        { name: 'सामान्य सर्दी', category: 'श्वसन', icon: '🤧', en: 'Common Cold', severity: 'Low', prevalence: '95%' },
        { name: 'गैस्ट्राइटिस', category: 'पाचन', icon: '🫄', en: 'Gastritis', severity: 'Medium', prevalence: '20%' },
        { name: 'अनिद्रा', category: 'नींद विकार', icon: '😴', en: 'Insomnia', severity: 'Medium', prevalence: '30%' },
        { name: 'मुंहासे', category: 'त्वचा', icon: '🔴', en: 'Acne', severity: 'Low', prevalence: '85%' },
        { name: 'बालों का झड़ना', category: 'त्वचा संबंधी', icon: '💇', en: 'Hair Loss', severity: 'Low', prevalence: '50%' }
    ],
    od: [
        { name: 'ମଲେରିଆ', category: 'ସଂକ୍ରାମକ', icon: '🦟', en: 'Malaria', severity: 'High', prevalence: 'Varies' },
        { name: 'ଡେଙ୍ଗୁ', category: 'ସଂକ୍ରାମକ', icon: '🦟', en: 'Dengue', severity: 'High', prevalence: 'Varies' },
        { name: 'ସିକଲ ସେଲ ରୋଗ', category: 'ଜନନାତ୍ମକ', icon: '🩸', en: 'Sickle Cell Disease', severity: 'High', prevalence: 'Varies' },
        { name: 'ଟିବି (କ୍ଷୟ ରୋଗ)', category: 'ସଂକ୍ରାମକ', icon: '🫁', en: 'TB (Tuberculosis)', severity: 'High', prevalence: 'Varies' },
        { name: 'ସ୍କ୍ରବ ଟାଇଫସ', category: 'ସଂକ୍ରାମକ', icon: '🕷️', en: 'Scrub Typhus', severity: 'Medium-High', prevalence: 'Varies' },
        { name: 'ଲେପ୍ଟୋସ୍ପାଇରୋସିସ', category: 'ସଂକ୍ରାମକ', icon: '🦠', en: 'Leptospirosis', severity: 'Medium', prevalence: 'Varies' },
        { name: 'ଭାଇରାଲ ହେପାଟାଇଟିସ', category: 'ସଂକ୍ରାମକ', icon: '🧪', en: 'Viral Hepatitis', severity: 'High', prevalence: 'Varies' },
        { name: 'ମଧୁମେହ', category: 'ଚୟାପଚୟ', icon: '🩺', en: 'Diabetes', severity: 'High', prevalence: '11%' },
        { name: 'ରକ୍ତଚାପ', category: 'ହୃଦକ୍ଷେତ୍ର', icon: '❤️', en: 'Hypertension', severity: 'High', prevalence: '25%' },
        { name: 'ମାଇଗ୍ରେନ', category: 'ନ୍ୟୁରୋଲଜିକାଲ', icon: '🧠', en: 'Migraine', severity: 'Medium', prevalence: '15%' },
        { name: 'ଦମ', category: 'ଶ୍ୱାସନ', icon: '🫁', en: 'Asthma', severity: 'Medium', prevalence: '8%' },
        { name: 'ସନ୍ଧିବାଥ', category: 'ମାସ୍ପେଶୀ', icon: '🦴', en: 'Arthritis', severity: 'Medium', prevalence: '23%' },
        { name: 'ଡିପ୍ରେସନ', category: 'ମାନସିକ ସ୍ୱାସ୍ଥ୍ୟ', icon: '🧠', en: 'Depression', severity: 'High', prevalence: '12%' },
        { name: 'ଚିନ୍ତା', category: 'ମାନସିକ ସ୍ୱାସ୍ଥ୍ୟ', icon: '😰', en: 'Anxiety', severity: 'Medium', prevalence: '18%' },
        { name: 'ସାଧାରଣ ସର୍ଦି', category: 'ଶ୍ୱାସନ', icon: '🤧', en: 'Common Cold', severity: 'Low', prevalence: '95%' },
        { name: 'ଗ୍ୟାସ୍ଟ୍ରାଇଟିସ', category: 'ପାଚନ', icon: '🫄', en: 'Gastritis', severity: 'Medium', prevalence: '20%' }
    ],
    sat: [
        { name: 'ᱢᱩᱫᱷᱩᱢᱮᱦ', category: 'ᱠᱟᱢᱩᱫᱤᱥᱴᱤᱠ', icon: '🩺', en: 'Diabetes', severity: 'ᱵᱟᱹᱲ', prevalence: '11%' },
        { name: 'ᱛᱚᱲᱚᱞ ᱨᱚᱠᱛᱚ', category: 'ᱠᱟᱲᱤᱱᱚ', icon: '❤️', en: 'Hypertension', severity: 'ᱵᱟᱹᱲ', prevalence: '25%' },
        { name: 'ᱢᱟᱭᱜᱨᱮᱱ', category: 'ᱱᱩᱭᱚᱨᱚᱜᱤᱠ', icon: '🧠', en: 'Migraine', severity: 'ᱢᱤᱰᱭᱩᱢ', prevalence: '15%' },
        { name: 'ᱟᱥᱴᱟᱢᱟ', category: 'ᱨᱮᱱᱚᱜᱤᱠ', icon: '🫁', en: 'Asthma', severity: 'ᱢᱤᱰᱭᱩᱢ', prevalence: '8%' },
        { name: 'ᱟᱨᱴᱨᱟᱤᱥ', category: 'ᱢᱟᱥᱯᱮᱥᱤ', icon: '🦴', en: 'Arthritis', severity: 'ᱢᱤᱰᱭᱩᱢ', prevalence: '23%' },
        { name: 'ᱰᱤᱯᱨᱮᱥᱚᱱ', category: 'ᱢᱟᱱᱥᱤᱠ', icon: '🧠', en: 'Depression', severity: 'ᱵᱟᱹᱲ', prevalence: '12%' },
        { name: 'ᱟᱱᱟᱭᱤᱥᱤ', category: 'ᱢᱟᱱᱥᱤᱠ', icon: '😰', en: 'Anxiety', severity: 'ᱢᱤᱰᱭᱩᱢ', prevalence: '18%' },
        { name: 'ᱠᱚᱢᱚᱱ ᱠᱚᱞᱰ', category: 'ᱨᱮᱱᱚᱜᱤᱠ', icon: '🤧', en: 'Common Cold', severity: 'ᱠᱷᱩᱞ', prevalence: '95%' },
        { name: 'ᱜᱮᱥᱴᱨᱟᱤᱴᱤᱥ', category: 'ᱯᱟᱪᱤᱱ', icon: '🫄', en: 'Gastritis', severity: 'ᱢᱤᱰᱭᱩᱢ', prevalence: '20%' },
        { name: 'ᱤᱱᱥᱚᱢᱱᱤᱭᱟ', category: 'ᱱᱤᱱᱰ', icon: '😴', en: 'Insomnia', severity: 'ᱢᱤᱰᱭᱩᱢ', prevalence: '30%' },
        { name: 'ᱟᱠᱱᱤ', category: 'ᱯᱤᱡᱚᱱ', icon: '🔴', en: 'Acne', severity: 'ᱠᱷᱩᱞ', prevalence: '85%' },
        { name: 'ᱦᱟᱭᱨ ᱞᱚᱥ', category: 'ᱰᱤᱨᱢᱟᱴᱚᱞᱚᱜᱤᱠ', icon: '💇', en: 'Hair Loss', severity: 'ᱠᱷᱩᱞ', prevalence: '50%' },
        { name: 'ᱟᱞᱚᱨᱡᱤᱥ', category: 'ᱤᱢᱩᱱᱚ', icon: '🤧', en: 'Allergies', severity: 'ᱢᱤᱰᱭᱩᱢ', prevalence: '25%' },
        { name: 'ᱵᱟᱠ ᱯᱮᱭᱱ', category: 'ᱢᱟᱥᱯᱮᱥᱤ', icon: '🦴', en: 'Back Pain', severity: 'ᱢᱤᱰᱭᱩᱢ', prevalence: '65%' },
        { name: 'ᱯᱷᱟᱴᱤᱜᱩᱮ', category: 'ᱡᱮᱱᱨᱟᱞ', icon: '😴', en: 'Fatigue', severity: 'ᱢᱤᱰᱭᱩᱢ', prevalence: '40%' },
        { name: 'ᱢᱟᱞᱮᱨᱤᱭᱟ', category: 'ᱥᱟᱠᱨᱟᱢᱠ', icon: '🦟', en: 'Malaria', severity: 'ᱵᱟᱹᱲ', prevalence: '—' },
        { name: 'ᱰᱮᱝᱜᱩ', category: 'ᱥᱟᱠᱨᱟᱢᱠ', icon: '🦟', en: 'Dengue', severity: 'ᱵᱟᱹᱲ', prevalence: '—' }
    ]
};

// Common Symptoms data
const commonSymptoms = {
    en: [
        'Fever', 'Headache', 'Cough', 'Fatigue', 'Nausea', 'Dizziness',
        'Chest Pain', 'Shortness of Breath', 'Joint Pain', 'Muscle Aches',
        'Sore Throat', 'Runny Nose', 'Stomach Pain', 'Back Pain',
        'Sleep Problems', 'Anxiety', 'Loss of Appetite', 'Skin Rash'
    ],
    hi: [
        'बुखार', 'सिरदर्द', 'खांसी', 'थकान', 'जी मिचलाना', 'चक्कर आना',
        'छाती में दर्द', 'सांस लेने में तकलीफ', 'जोड़ों का दर्द', 'मांसपेशियों में दर्द',
        'गले में खराश', 'नाक बहना', 'पेट दर्द', 'कमर दर्द',
        'नींद की समस्या', 'चिंता', 'भूख न लगना', 'त्वचा पर चकत्ते'
    ],
    od: [
        'ଜ୍ୱର', 'ଶିରଦର୍ଦନ', 'ଖାଂସି', 'କ୍ଲାନ୍ତି', 'ମତି', 'ଚକ୍କର',
        'ଛାତିରେ ବେଦନା', 'ଶ୍ୱାସକଷ୍ଟ', 'ସଂୟୁକ୍ତ ଯନ୍ତ୍ରଣା', 'ପେଶୀ ବେଦନା',
        'ଗଳାରେ ଖରାସ', 'ନାକ ବାହା', 'ପେଟ ବେଦନା', 'ପିଛା ଯନ୍ତ୍ରଣା',
        'ନିଦ୍ରା ସମସ୍ୟା', 'ଚିନ୍ତା', 'ଭୋକ ହ୍ରାସ', 'ତ୍ୱକରେ ଫସ୍କା'
    ],
    sat: [
        'ᱵᱩᱦᱟᱨ', 'ᱥᱤᱨᱰᱟᱨᱰ', 'ᱠᱚᱯᱷ', 'ᱯᱟᱲᱦᱟᱹᱞᱤ', 'ᱟᱹᱭᱩᱠᱟ', 'ᱪᱤᱡᱤᱱᱮᱥ',
        'ᱪᱮᱥᱴ ᱯᱮᱭᱱ', 'ᱥᱚᱨᱴ ᱮᱴ ᱮᱵᱨᱮᱴ', 'ᱡᱚᱭᱱᱴ ᱯᱮᱭᱱ', 'ᱢᱚᱥᱠᱚᱞ ᱟᱠᱟᱭᱤᱥ',
        'ᱥᱚᱨ ᱴᱨᱚᱴ', 'ᱨᱚᱱᱤ ᱱᱚᱥ', 'ᱯᱮᱴ ᱯᱮᱭᱱ', 'ᱵᱟᱠ ᱯᱮᱭᱱ',
        'ᱱᱤᱰᱨᱟ ᱯᱮᱭᱱ', 'ᱟᱱᱟᱭᱤᱥᱤ', 'ᱞᱚᱥ ᱮᱯᱯᱚᱴᱤᱴᱤ', 'ᱥᱠᱤᱱ ᱨᱮᱥ'
    ]
};

const healthData = {
    Diabetes: {
        en: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'Avoid prolonged sitting - take breaks every 30 minutes',
                            'No intense exercise without medical supervision',
                            'Monitor blood sugar before and after exercise'
                        ],
                        food: [
                            'Avoid sugary drinks and desserts',
                            'Limit refined carbohydrates (white bread, pasta)',
                            'No processed foods high in trans fats'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Bitter gourd (karela) juice on empty stomach',
                            'Fenugreek seeds soaked overnight, consume morning'
                        ],
                        homemade: [
                            'Apple cider vinegar diluted in water before meals',
                            'Green tea 2-3 times daily'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'Keep glucose tablets during physical activities',
                            'Avoid exercising when blood sugar is above 250 mg/dL'
                        ],
                        food: [
                            'Restrict alcohol consumption',
                            'Avoid large meals - eat smaller, frequent meals'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Cinnamon powder with warm water twice daily',
                            'Jamun seed powder 1 tsp with water'
                        ],
                        homemade: [
                            'Aloe vera juice (2 tbsp) daily morning',
                            'Methi water (fenugreek soaked water)'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'Engage only in light activities like walking',
                            'Avoid heavy lifting and strenuous exercises',
                            'Rest adequately to prevent fatigue'
                        ],
                        food: [
                            'Strictly avoid fried and oily foods',
                            'Prefer whole grains and fiber-rich vegetables',
                            'Low-salt and low-fat diet recommended'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Gudmar leaves decoction once daily',
                            'Turmeric with warm milk at night'
                        ],
                        homemade: [
                            'Warm water with lemon early morning',
                            'Boiled drumstick leaves soup regularly'
                        ]
                    }
                }
            }
        },
        hi: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'लंबे समय तक बैठने से बचें - हर 30 मिनट में ब्रेक लें',
                            'बिना मेडिकल सलाह के भारी व्यायाम न करें',
                            'व्यायाम से पहले और बाद में ब्लड शुगर मॉनिटर करें'
                        ],
                        food: [
                            'मीठे पेय और मिठाइयों से बचें',
                            'सफेद ब्रेड और पास्ता जैसी परिष्कृत कार्बोहाइड्रेट सीमित करें',
                            'ट्रांस फैट वाले प्रोसेस्ड फूड से बचें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'खाली पेट करेला का जूस लें',
                            'अजवाइन के बीज रात भर भिगोकर सुबह खाएं'
                        ],
                        homemade: [
                            'खाने से पहले सेब का सिरका पानी में मिलाकर पिएँ',
                            'ग्रीन टी 2-3 बार रोज़ाना'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'शारीरिक गतिविधियों के दौरान ग्लूकोज टैबलेट रखें',
                            'जब ब्लड शुगर 250 mg/dL से अधिक हो, व्यायाम न करें'
                        ],
                        food: [
                            'शराब का सेवन सीमित करें',
                            'बड़े भोजन से बचें - छोटे, बार-बार भोजन करें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'दालचीनी पाउडर गर्म पानी के साथ दिन में दो बार लें',
                            'जामुन के बीज का पाउडर 1 चम्मच पानी के साथ लें'
                        ],
                        homemade: [
                            'एलोवेरा जूस (2 बड़े चम्मच) सुबह',
                            'मेथी का पानी (रात भर भिगोई मेथी) पिएँ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'केवल हल्की गतिविधियाँ करें जैसे टहलना',
                            'भारी वजन उठाने और कठिन व्यायाम से बचें',
                            'थकान से बचने के लिए पर्याप्त आराम करें'
                        ],
                        food: [
                            'तली-भुनी और तेलीय चीज़ें न खाएँ',
                            'साबुत अनाज और रेशेदार सब्ज़ियाँ लें',
                            'कम नमक और कम वसा वाला आहार अपनाएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'गुड़मार की पत्तियों का काढ़ा दिन में एक बार',
                            'रात को हल्दी वाला दूध पिएँ'
                        ],
                        homemade: [
                            'सुबह खाली पेट नींबू पानी पिएँ',
                            'सहजन के पत्तों का उबला हुआ सूप लें'
                        ]
                    }
                }
            }
        },
        od: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ଦୀର୍ଘ ସମୟ ଧରି ବସିବାରୁ ବଞ୍ଚନ୍ତୁ - ପ୍ରତ୍ୟେକ 30 ମିନିଟରେ ବ୍ରେକ୍ ନିଅନ୍ତୁ',
                            'ୱେସ୍ତା ଅଭ୍ୟାସ ଚିକିତ୍ସା ସହିତ ଛାଡ଼ନ୍ତୁ',
                            'ଅଭ୍ୟାସ ପୂର୍ବରୁ ଏବଂ ପରେ ରକ୍ତ ସିନ୍ଧୁର ନିରୀକ୍ଷଣ କରନ୍ତୁ'
                        ],
                        food: [
                            'ମିଠା ପାନୀୟ ଓ ମିଠା ଖାଦ୍ୟରୁ ବଞ୍ଚନ୍ତୁ',
                            'ସଫେଦ ରୋଟି ଓ ପାସ୍ତା ଶୀଘ୍ର ପଚନ ଖାଦ୍ୟ ସୀମିତ କରନ୍ତୁ',
                            'ଟ୍ରାନ୍ସ ଫାଟ୍ ଥିବା ପ୍ରୋସେସ୍ ଖାଦ୍ୟ ଖାଇବାରୁ ବଞ୍ଚନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଖାଲି ପେଟ କରେଲା ରସ ପିଇବା',
                            'ରାତି ଭିଜାଇଥିବା ମେଥି ଦାଣା ସକାଳେ ଖାଉନ୍ତୁ'
                        ],
                        homemade: [
                            'ଖାଦ୍ୟ ପୂର୍ବରୁ ସେବ ଇନ୍ସିଡର୍ ବିନିଆଳ ଜଳରେ ମିଶାଇ ପିଇବା',
                            'ଗ୍ରୀନ ଟି 2-3ଥର ପ୍ରତିଦିନ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ଶାରୀରିକ କ୍ରିୟାକଳାପ ସମୟରେ ଗ୍ଲୁକୋଜ୍ ଟାବଲେଟ୍ ରଖନ୍ତୁ',
                            'ରକ୍ତ ସିନ୍ଧୁ 250 mg/dL ଉପରେ ଥିଲେ ଅଭ୍ୟାସ କରନ୍ତୁନାହିଁ'
                        ],
                        food: [
                            'ମଦ୍ୟପାନ ସୀମିତ କରନ୍ତୁ',
                            'ବଡ଼ ଖାଦ୍ୟ ଖାଇବାରୁ ବଞ୍ଚନ୍ତୁ - ଛୋଟ, ବାରମ୍ବାର ଖାଦ୍ୟ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଦାଲଚିନୀ ପାଉଡର୍ ଗରମ ଜଳରେ ଦିନ 2ଥର ପିଇବା',
                            'ଜାମୁନ୍ ବିଜ ପାଉଡର୍ 1 ଚମ୍ଚ ପାଣିରେ'
                        ],
                        homemade: [
                            'ଏଲୋଭେରା ରସ (2 ଚମ୍ଚ) ସକାଳ',
                            'ମେଥି ପାଣି (ରାତି ଭିଜାଇଥିବା) ପିଇବା'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'କେବଳ ହଲ୍କା କାର୍ଯ୍ୟ କରନ୍ତୁ ଯେପରିକି ହାଟିବା',
                            'ଭାରୀ ବସ୍ତୁ ଉଠାଇବା ଏବଂ କଷ୍ଟକର ଅଭ୍ୟାସରୁ ବଞ୍ଚନ୍ତୁ',
                            'ଥକାନି ଏଡାଇବା ପାଇଁ ପର୍ଯ୍ୟାପ୍ତ ବିଶ୍ରାମ କରନ୍ତୁ'
                        ],
                        food: [
                            'ତେଲିଆ ଏବଂ ଭଜା ଖାଦ୍ୟରୁ ବଞ୍ଚନ୍ତୁ',
                            'ସାବୁତ ଧାନ୍ୟ ଏବଂ ତରକାରି ଖାନ୍ତୁ',
                            'କମ୍ ଲୁଣ ଏବଂ କମ୍ ତେଲର ଖାଦ୍ୟ ନିୟମିତ କରନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଗୁଡମର ପତ୍ରର କାଢା ପିଇବା',
                            'ହଳଦୀ ସହିତ ଗରମ ଦୁଧ ପିଇବା'
                        ],
                        homemade: [
                            'ସକାଳେ ଗରମ ପାଣି ସହିତ ଲେମ୍ନ ପିଇବା',
                            'ସଜନା ପତ୍ରର ସୁପ୍ ନିୟମିତ ପିଇବା'
                        ]
                    }
                }
            }
        },
        sat: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ᱦᱚᱱ ᱠᱟᱹᱢᱤ ᱯᱟᱹᱱ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ - ᱯᱤᱨᱤ 30 ᱢᱤᱱᱤᱛ ᱚᱱ ᱵᱟᱝ ᱠᱟᱹᱢ ᱵᱟᱝᱰᱤ',
                            'ᱥᱟᱨᱭᱤᱨ ᱠᱟᱹᱢᱤ ᱟᱹᱨ ᱵᱟᱝ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                            'ᱟᱢᱤᱫ ᱮᱛᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱨᱮ ᱵᱟᱝ ᱢᱟᱣᱟ ᱠᱮᱨᱟᱢ'
                        ],
                        food: [
                            'ᱢᱤᱛᱟ ᱯᱮᱱᱤᱭ ᱵᱟᱝ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                            'ᱥᱟᱨᱮᱱ ᱠᱮᱨᱟᱢ ᱵᱟᱝ ᱥᱮᱯ ᱟᱹᱱᱟ',
                            'ᱛᱚᱯᱚᱫ ᱵᱟᱝ ᱠᱚᱯᱚᱫ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱠᱟᱹᱲᱤ ᱠᱚᱯᱚᱫ ᱦᱮᱭᱟᱹᱱ',
                            'ᱢᱮᱛᱤ ᱠᱟᱹᱲᱤ ᱵᱟᱝ ᱥᱮᱯ ᱟᱹᱱᱟ'
                        ],
                        homemade: [
                            'ᱟᱰᱚ ᱪᱟᱭ ᱠᱚᱯᱚᱫ',
                            'ᱜᱨᱤᱱ ᱛᱤ 2-3 ᱵᱮᱞᱮ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ᱥᱟᱨᱭᱤᱨ ᱠᱟᱹᱢᱤ ᱟᱹᱨ ᱵᱟᱝ ᱜᱞᱩᱠᱚᱡ ᱛᱟᱵᱮᱞᱮᱛ ᱨᱮᱭᱟᱹᱱ',
                            'ᱨᱮᱭᱟᱹᱱ 250 mg/dL ᱜᱮᱨᱟᱢ ᱚᱯᱚᱫ ᱥᱟᱨᱭᱤᱨ ᱠᱟᱹᱢᱤ ᱠᱚᱯᱚᱫ ᱨᱮᱭᱟᱹᱱ'
                        ],
                        food: [
                            'ᱢᱟᱰᱭᱯᱟᱱ ᱥᱤᱨᱮᱱ ᱵᱟᱝ',
                            'ᱨᱮᱭᱟᱹᱱ ᱟᱹᱱᱟ ᱛᱚᱯᱚᱫ ᱵᱟᱝ - ᱥᱤᱨᱮᱱ ᱚᱹᱱ ᱵᱮᱞᱮ ᱛᱟᱭᱟᱹᱱ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱛᱤ ᱪᱚᱱ ᱠᱚᱯᱚᱫ ᱦᱮᱭᱟᱹᱱ',
                            'ᱜᱨᱤᱱ ᱯᱤᱭᱟᱹᱱ ᱠᱮᱨᱟᱢ'
                        ],
                        homemade: [
                            'ᱏᱞᱚᱣᱮᱨᱟ ᱡᱚᱯ (2 ᱛᱮᱯᱮ) ᱥᱟᱨᱤᱨ',
                            'ᱨᱮᱛ ᱠᱚᱯᱚᱫ ᱵᱟᱝ ᱮᱛᱮᱭᱟᱹᱱ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ᱦᱟᱹᱞᱠᱟ ᱠᱚᱨᱤᱭᱟ ᱵᱟᱝ ᱚᱠᱟᱛᱟ ᱮᱱᱟ ᱚᱞ ᱜᱮᱲᱤᱧ',
                            'ᱟᱠᱷᱟᱨ ᱯᱟᱱᱛᱟ ᱠᱟᱹᱢᱤ ᱵᱟᱝ ᱛᱚᱡᱟᱭ',
                            'ᱵᱟᱹᱛᱨᱤ ᱦᱟᱹᱞᱠᱟᱛ ᱢᱟᱹᱭᱟᱭ ᱠᱮᱨᱟᱢ'
                        ],
                        food: [
                            'ᱦᱚᱞᱟᱹ ᱟᱹᱨ ᱡᱟᱨᱤ ᱠᱟᱛᱷᱟᱹᱭ ᱛᱮᱱᱟᱭ ᱚᱠᱟᱛᱟ',
                            'ᱥᱟᱵᱩᱛ ᱠᱚᱲᱤ ᱟᱹᱨ ᱯᱷᱟᱹᱲᱤ ᱪᱮᱭᱴᱚᱱ ᱛᱮᱱᱟᱭ',
                            'ᱠᱚᱢ ᱱᱟᱢᱠ ᱟᱹᱨ ᱠᱚᱢ ᱯᱷᱟᱹᱴ ᱠᱚᱯᱚᱫ ᱛᱮᱱᱟᱭ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱜᱩᱰᱢᱟᱨ ᱯᱚᱛᱷᱟᱹᱭ ᱜᱚᱱᱚᱛᱚ',
                            'ᱦᱚᱞᱫᱤ ᱟᱹᱨ ᱟᱯᱷᱤ ᱢᱮᱞ ᱦᱮᱭᱟᱹᱱ'
                        ],
                        homemade: [
                            'ᱦᱚᱞᱟᱹ ᱢᱟᱹᱲᱤᱭᱟᱭ ᱞᱮᱢᱚᱱ ᱯᱤᱭᱟᱹᱱ',
                            'ᱥᱚᱡᱚᱱ ᱯᱚᱛᱷᱟᱹᱭ ᱡᱚᱯ ᱜᱮᱲᱤᱧ'
                        ]
                    }
                }
            }
        }
    },
    Malaria: {
        en: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'Avoid excessive physical exertion during fever',
                            'Take adequate rest to support recovery',
                            'Keep body hydrated to prevent weakness'
                        ],
                        food: [
                            'Avoid oily and spicy foods',
                            'Consume light and easily digestible meals',
                            'Drink sufficient fluids like water, coconut water, ORS'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Giloy (Guduchi) juice daily morning',
                            'Neem leaves decoction once a day'
                        ],
                        homemade: [
                            'Tulsi leaves boiled in water with black pepper',
                            'Lemon water with a pinch of rock salt'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'Avoid outdoor activities, especially during mosquito hours (dusk & dawn)',
                            'Ensure room is mosquito-proof (nets, repellents)',
                            'Do not skip prescribed medications'
                        ],
                        food: [
                            'Prefer khichdi, soups, and boiled vegetables',
                            'Avoid caffeinated and carbonated drinks',
                            'Take fresh fruits like papaya, orange, and pomegranate'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Papaya leaf juice (2 tsp twice daily)',
                            'Chirayta herb decoction for fever control'
                        ],
                        homemade: [
                            'Ginger tea with honey for fever relief',
                            'Warm turmeric milk at night'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'Strict bed rest is essential',
                            'Avoid any form of travel or heavy activity',
                            'Regular monitoring of temperature and hydration'
                        ],
                        food: [
                            'Soft, semi-liquid foods for easy digestion',
                            'High-iron foods like spinach and beetroot to fight anemia',
                            'Plenty of fluids to avoid dehydration'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Ashwagandha with warm water to boost strength',
                            'Giloy + Tulsi + Black pepper decoction daily'
                        ],
                        homemade: [
                            'Boiled rice water for energy and hydration',
                            'Pomegranate juice to improve hemoglobin'
                        ]
                    }
                }
            }
        },
        hi: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'बुखार के दौरान अधिक शारीरिक मेहनत न करें',
                            'आराम करें और शरीर को विश्राम दें',
                            'कमज़ोरी से बचने के लिए पर्याप्त पानी पिएँ'
                        ],
                        food: [
                            'तेल और मसालेदार भोजन से बचें',
                            'हल्का और आसानी से पचने वाला भोजन लें',
                            'नारियल पानी, ओआरएस और सूप जैसे तरल पदार्थ पिएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'गिलोय का जूस रोज़ सुबह',
                            'नीम की पत्तियों का काढ़ा दिन में एक बार'
                        ],
                        homemade: [
                            'तुलसी की पत्तियाँ काली मिर्च के साथ उबालकर पिएँ',
                            'नींबू पानी में सेंधा नमक मिलाकर पिएँ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'सुबह-शाम मच्छरों के समय बाहर न जाएँ',
                            'कमरे को मच्छर-रोधी बनाएँ (जाली, कॉइल, रिपेलेंट)',
                            'दवा समय पर लें, बीच में न छोड़ें'
                        ],
                        food: [
                            'खिचड़ी, सूप और उबली सब्जियाँ खाएँ',
                            'कैफीन और सोडा पेय से बचें',
                            'पपीता, संतरा और अनार जैसे फल खाएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'पपीते के पत्तों का रस (2 चम्मच दिन में दो बार)',
                            'चिरायता का काढ़ा बुखार के लिए'
                        ],
                        homemade: [
                            'अदरक की चाय शहद के साथ',
                            'रात को हल्दी वाला दूध पिएँ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'पूर्ण आराम करें',
                            'यात्रा और भारी काम से बचें',
                            'बुखार और पानी की मात्रा नियमित रूप से जाँचें'
                        ],
                        food: [
                            'खिचड़ी और दलिया जैसे हल्के भोजन लें',
                            'पालक और चुकंदर जैसे आयरन युक्त भोजन खाएँ',
                            'पानी और तरल पदार्थ भरपूर मात्रा में लें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'अश्वगंधा गुनगुने पानी के साथ लें',
                            'गिलोय + तुलसी + काली मिर्च का काढ़ा पिएँ'
                        ],
                        homemade: [
                            'उबले चावल का पानी ऊर्जा के लिए पिएँ',
                            'अनार का जूस hemoglobin बढ़ाने के लिए'
                        ]
                    }
                }
            }
        },
        od: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ଜ୍ୱର ସମୟରେ ଅଧିକ କାମ କରିବାରୁ ବଞ୍ଚନ୍ତୁ',
                            'ପର୍ଯ୍ୟାପ୍ତ ବିଶ୍ରାମ କରନ୍ତୁ',
                            'ଦେହରେ ପାଣିର ଅଭାବ ହେବାକୁ ଦିଅନ୍ତୁ ନାହିଁ'
                        ],
                        food: [
                            'ତେଲିଆ ଓ ମସଲାଦାର ଖାଦ୍ୟରୁ ବଞ୍ଚନ୍ତୁ',
                            'ହଳକା ଓ ସହଜରେ ପଚେଇବା ଖାଦ୍ୟ ଖାନ୍ତୁ',
                            'ନଡିଆ ପାଣି, ଓଆରଏସ, ସୁପ୍ ପିଇବା'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଗୁଡୁଚି (ଗିଲୋୟ) ରସ ସକାଳେ ପିଇବା',
                            'ନିମ୍ ପତ୍ରର କାଢା ପିଇବା'
                        ],
                        homemade: [
                            'ତୁଳସୀ ପତ୍ର କଳା ଗୋଲମରିଚ ସହିତ ଫୋଟାଇ ପିଇବା',
                            'ଲେମ୍ନ ପାଣି ସେନ୍ଧା ଲୁଣ ସହିତ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ସକାଳ-ସନ୍ଧ୍ୟାରେ ମାଛିର ସମୟରେ ବାହାରକୁ ନଯାଆନ୍ତୁ',
                            'ମାଛି-ରୋଧକ ଜାଲି, କୋଇଲ ବ୍ୟବହାର କରନ୍ତୁ',
                            'ଡାକ୍ତରଙ୍କ ଦିଆ ଔଷଧ ବାତିଲ କରନ୍ତୁ ନାହିଁ'
                        ],
                        food: [
                            'ଖିଚୁଡ଼ି, ସୁପ୍, ଉବା ସବୁଜି ଖାନ୍ତୁ',
                            'ଚା, କଫି, ସୋଡା ପାନୀୟରୁ ବଞ୍ଚନ୍ତୁ',
                            'ପପିତା, କମଳା, ଅନାର ଖାନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ପପିତା ପତ୍ରର ରସ (2 ଚମ୍ଚ, ଦିନେ 2ଥର)',
                            'ଚିରାୟତା ଗଛର କାଢା'
                        ],
                        homemade: [
                            'ଅଦା ଚା ମଧ ସହିତ',
                            'ହଳଦୀ ସହିତ ଗରମ ଦୁଧ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ପୁରା ବିଶ୍ରାମ କରନ୍ତୁ',
                            'ଭାରୀ କାମ ଓ ଯାତ୍ରାରୁ ବଞ୍ଚନ୍ତୁ',
                            'ଜ୍ୱର ଓ ପାଣିର ପରିମାଣ ନିୟମିତ ଚେକ୍ କରନ୍ତୁ'
                        ],
                        food: [
                            'ହଳକା ଭୋଜନ (ଖିଚୁଡ଼ି, ଦଲିଆ)',
                            'ପାଳଙ୍ଗ, ବିଟ୍ ଭଳି ଆଇରନ ଖାଦ୍ୟ',
                            'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ଓ ରସାଳିଆ ପଦାର୍ଥ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଅଶ୍ୱଗନ୍ଧା ଗରମ ପାଣି ସହିତ',
                            'ଗିଲୋୟ + ତୁଳସୀ + କଳା ଗୋଲମରିଚ କାଢା'
                        ],
                        homemade: [
                            'ଭାତର ପାଣି ପିଇବା',
                            'ଅନାରର ରସ'
                        ]
                    }
                }
            }
        },
        sat: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ᱡᱩᱨ ᱡᱟᱭ ᱦᱮᱸᱞ ᱠᱟᱹᱢᱤ ᱵᱟᱝ',
                            'ᱦᱮᱸᱞ ᱯᱟᱱᱛᱟ ᱵᱟᱝ ᱨᱟᱢ',
                            'ᱟᱹᱭᱛᱤᱡ ᱯᱟᱹᱱᱤᱭᱟ ᱡᱮᱜᱟᱹᱭ ᱠᱚ'
                        ],
                        food: [
                            'ᱴᱮᱞ ᱟᱹᱨ ᱢᱟᱥᱟᱞᱟᱰᱟᱨ ᱠᱚᱵᱟᱝ',
                            'ᱦᱟᱞᱠᱟ ᱟᱹᱨ ᱯᱷᱟᱹᱲᱤ ᱠᱚᱭ ᱞᱮᱱᱟ',
                            'ᱞᱮᱢᱚᱱ ᱯᱟᱹᱱᱤ, ᱠᱚᱢᱚᱱᱤᱴ ᱯᱟᱹᱱᱤ ᱟᱨ ORS ᱵᱟᱝ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱜᱤᱞᱚᱭ ᱡᱩᱭᱥ ᱥᱟᱠᱟᱞᱮ',
                            'ᱱᱤᱢ ᱯᱚᱛᱷᱟᱹᱭ ᱜᱚᱱᱚᱛᱚ'
                        ],
                        homemade: [
                            'ᱴᱩᱞᱥᱤ ᱯᱚᱛᱷᱟᱹᱭ ᱦᱚᱞᱫᱤ ᱵᱟᱝ ᱵᱟᱝᱠᱟᱹᱨ',
                            'ᱞᱮᱢᱚᱱ ᱯᱟᱹᱱᱤ ᱥᱮᱱᱫᱟ ᱱᱟᱢᱠ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ᱥᱚᱢ ᱟᱦᱟᱸᱴ ᱡᱮᱞᱟᱭ ᱵᱟᱝ',
                            'ᱢᱟᱪᱷᱚᱨ ᱜᱚᱲᱤᱧ ᱦᱮᱱᱟᱭ ᱠᱚ ᱞᱮᱱᱟ',
                            'ᱠᱷᱚᱸᱡᱟᱜᱟᱱ ᱠᱟᱹᱢᱤᱡ ᱵᱟᱝ ᱵᱟᱲᱟᱭ'
                        ],
                        food: [
                            'ᱠᱷᱤᱪᱤ, ᱥᱩᱯ, ᱵᱚᱞᱤᱰ ᱟᱹᱯᱚᱫ ᱞᱮᱱᱟ',
                            'ᱠᱟᱯᱷᱤᱱ ᱟᱨ ᱠᱚᱹᱯᱚᱱᱮᱴᱮᱰ ᱠᱚᱵᱟᱝ',
                            'ᱯᱟᱯᱤᱭᱟ, ᱚᱨᱡ, ᱯᱚᱱᱟᱢᱮᱲ ᱞᱮᱱᱟ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱯᱟᱯᱤᱭᱟ ᱯᱚᱛᱷᱟᱹᱭ ᱡᱩᱭᱥ',
                            'ᱪᱤᱨᱟᱭᱛᱟ ᱜᱚᱱᱚᱛᱚ'
                        ],
                        homemade: [
                            'ᱜᱤᱱᱡᱟᱨ ᱛᱤ ᱢᱚᱲᱟ ᱥᱟᱹᱨ',
                            'ᱦᱚᱞᱫᱤ ᱟᱹᱨ ᱚᱯᱷᱤ ᱢᱮᱞ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ᱯᱩᱨᱟ ᱨᱟᱢ',
                            'ᱚᱠᱟᱛᱟ ᱠᱟᱹᱢᱤ ᱵᱟᱝ',
                            'ᱡᱩᱨ ᱟᱨ ᱯᱟᱹᱱᱤ ᱯᱨᱤᱢᱟᱹᱱ ᱛᱤᱡ ᱵᱟᱲᱟᱭ'
                        ],
                        food: [
                            'ᱦᱟᱞᱠᱟ ᱯᱷᱚᱡᱚᱱ ᱞᱮᱱᱟ',
                            'ᱯᱟᱞᱟᱝ ᱟᱨ ᱵᱤᱴᱨᱚᱴ ᱟᱹᱭᱨᱱ ᱠᱚ ᱞᱮᱱᱟ',
                            'ᱯᱟᱹᱱᱤ ᱟᱹᱨ ᱚᱴᱚ ᱞᱮᱱᱟ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱟᱥᱣᱜᱟᱱᱫᱟ ᱜᱚᱱᱚᱛᱚ',
                            'ᱜᱤᱞᱚᱭ + ᱴᱩᱞᱥᱤ + ᱵᱟᱝᱠᱟᱹᱨ ᱜᱚᱱᱚᱛᱚ'
                        ],
                        homemade: [
                            'ᱵᱚᱞᱤᱰ ᱨᱟᱭᱥ ᱯᱟᱱᱤ',
                            'ᱯᱚᱱᱟᱢᱮᱲ ᱡᱩᱥ'
                        ]
                    }
                }
            }
        }
    },
    Dengue: {
        en: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'Avoid heavy physical activity during fever',
                            'Take complete rest as much as possible',
                            'Stay hydrated to prevent dehydration'
                        ],
                        food: [
                            'Avoid oily, fried and junk food',
                            'Eat easily digestible light meals',
                            'Drink fluids like ORS, coconut water, papaya leaf juice'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Papaya leaf extract (2 tsp twice daily)',
                            'Giloy juice for immunity boost'
                        ],
                        homemade: [
                            'Tulsi and black pepper boiled water',
                            'Pomegranate juice for platelet support'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'Avoid going outdoors, especially during mosquito hours',
                            'Ensure use of mosquito nets and repellents',
                            'Do not skip prescribed dengue tests and medications'
                        ],
                        food: [
                            'Khichdi, soups, porridge for easy digestion',
                            'Avoid caffeine, alcohol, and processed drinks',
                            'Consume fruits like kiwi, papaya, guava, and orange'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Papaya leaf juice daily to increase platelet count',
                            'Giloy and Aloe vera decoction'
                        ],
                        homemade: [
                            'Fenugreek tea (methi) to reduce fever',
                            'Fresh coriander leaf juice'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'Strict bed rest is mandatory',
                            'Avoid all kinds of physical exertion',
                            'Regular monitoring of platelet count and hydration'
                        ],
                        food: [
                            'Semi-solid, easy-to-digest meals',
                            'High-vitamin C fruits to improve immunity',
                            'Plenty of liquids to avoid dehydration'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Papaya leaf + Giloy + Tulsi decoction daily',
                            'Ashwagandha for strength and recovery'
                        ],
                        homemade: [
                            'Boiled rice water for energy',
                            'Goat milk or goat milk-based soup (traditional remedy for platelets)'
                        ]
                    }
                }
            }
        },
        hi: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'बुखार के दौरान भारी काम न करें',
                            'ज्यादा से ज्यादा आराम करें',
                            'डिहाइड्रेशन से बचने के लिए पर्याप्त पानी पिएँ'
                        ],
                        food: [
                            'तेल, तली हुई और जंक फूड से बचें',
                            'हल्का और आसानी से पचने वाला भोजन लें',
                            'ओआरएस, नारियल पानी और पपीते की पत्तियों का रस पिएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'पपीते की पत्तियों का रस (2 चम्मच दिन में दो बार)',
                            'गिलोय का रस प्रतिरक्षा बढ़ाने के लिए'
                        ],
                        homemade: [
                            'तुलसी और काली मिर्च का काढ़ा',
                            'अनार का जूस प्लेटलेट्स के लिए लाभकारी'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'सुबह-शाम मच्छरों के समय बाहर न जाएँ',
                            'मच्छरदानी और रिपेलेंट का प्रयोग करें',
                            'डेंगू की जाँच और दवा छोड़ें नहीं'
                        ],
                        food: [
                            'खिचड़ी, दलिया, सूप लें',
                            'कैफीन, शराब और प्रोसेस्ड ड्रिंक न लें',
                            'कीवी, पपीता, अमरूद और संतरा खाएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'पपीते की पत्तियों का रस प्लेटलेट्स के लिए',
                            'गिलोय और एलोवेरा का काढ़ा'
                        ],
                        homemade: [
                            'मेथी की चाय बुखार कम करने के लिए',
                            'धनिये के पत्तों का रस'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'कठोर आराम ज़रूरी है',
                            'शारीरिक मेहनत बिल्कुल न करें',
                            'प्लेटलेट्स और पानी की मात्रा नियमित चेक करें'
                        ],
                        food: [
                            'हल्का और आसानी से पचने वाला भोजन',
                            'विटामिन C वाले फल जैसे संतरा, नींबू',
                            'भरपूर मात्रा में तरल पदार्थ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'पपीता पत्ता + गिलोय + तुलसी का काढ़ा',
                            'अश्वगंधा ताकत बढ़ाने के लिए'
                        ],
                        homemade: [
                            'उबले चावल का पानी पिएँ',
                            'बकरी का दूध या सूप प्लेटलेट्स के लिए लाभकारी'
                        ]
                    }
                }
            }
        },
        od: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ଜ୍ୱର ସମୟରେ ଭାରୀ କାମ କରନ୍ତୁ ନାହିଁ',
                            'ପର୍ଯ୍ୟାପ୍ତ ବିଶ୍ରାମ କରନ୍ତୁ',
                            'ଡିହାଇଡ୍ରେସନ୍ ରୁ ବଞ୍ଚିବାକୁ ପାଣି ପିଆ'
                        ],
                        food: [
                            'ତେଲିଆ ଓ ଜଙ୍କ ଫୁଡ୍ ରୁ ବଞ୍ଚନ୍ତୁ',
                            'ହଳକା ଓ ସହଜରେ ପଚେଇବା ଖାଦ୍ୟ ଖାନ୍ତୁ',
                            'ORS, ନଡିଆ ପାଣି, ପପିତା ପତ୍ରର ରସ ପିଆ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ପପିତା ପତ୍ରର ରସ (2 ଚମ୍ଚ, ଦିନେ 2ଥର)',
                            'ଗିଲୋୟ ରସ ପ୍ରତିରୋଧକ ଶକ୍ତି ପାଇଁ'
                        ],
                        homemade: [
                            'ତୁଳସୀ ଓ କଳା ଗୋଲମରିଚ କାଢା',
                            'ଅନାର ରସ ପ୍ଲେଟଲେଟ୍ ପାଇଁ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ସକାଳ-ସନ୍ଧ୍ୟାରେ ମାଛି ସମୟରେ ବାହାରକୁ ନଯାଆନ୍ତୁ',
                            'ମାଛିଦାନୀ, କୋଇଲ ବ୍ୟବହାର କରନ୍ତୁ',
                            'ଡେଙ୍ଗୁ ଟେଷ୍ଟ ଓ ଔଷଧ ଛାଡନ୍ତୁ ନାହିଁ'
                        ],
                        food: [
                            'ଖିଚୁଡ଼ି, ଦଲିଆ, ସୁପ୍ ଖାନ୍ତୁ',
                            'ଚା, କଫି, ଅଲକୋହଲ୍ ବଞ୍ଚନ୍ତୁ',
                            'କିୱି, ପପିତା, ଗୁଆ, କମଳା ଖାନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ପପିତା ପତ୍ରର ରସ ପ୍ଲେଟଲେଟ୍ ବୃଦ୍ଧି ପାଇଁ',
                            'ଗିଲୋୟ ଓ ଆଲୋଭେରା କାଢା'
                        ],
                        homemade: [
                            'ମେଥି ଚା ଜ୍ୱର ପାଇଁ',
                            'ଧନିଆ ପତ୍ର ରସ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ସଂପୂର୍ଣ୍ଣ ବିଶ୍ରାମ ଆବଶ୍ୟକ',
                            'ଭାରୀ କାମ କରନ୍ତୁ ନାହିଁ',
                            'ପ୍ଲେଟଲେଟ୍ ଓ ପାଣିର ପରିମାଣ ଚେକ୍ କରନ୍ତୁ'
                        ],
                        food: [
                            'ହଳକା ଓ ସହଜରେ ପଚେଇବା ଖାଦ୍ୟ',
                            'ଭିଟାମିନ୍ C ଫଳ (କମଳା, ଲେମ୍ନ)',
                            'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ଓ ରସାଳିଆ ପଦାର୍ଥ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ପପିତା + ଗିଲୋୟ + ତୁଳସୀ କାଢା',
                            'ଅଶ୍ୱଗନ୍ଧା ଶକ୍ତି ପାଇଁ'
                        ],
                        homemade: [
                            'ଭାତର ପାଣି ପିଇବା',
                            'ବକରି ଦୁଧ/ସୁପ୍ ପ୍ଲେଟଲେଟ୍ ପାଇଁ'
                        ]
                    }
                }
            }
        },
        sat: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ᱡᱩᱨ ᱡᱟᱭ ᱦᱮᱸᱞ ᱠᱟᱹᱢ ᱵᱟᱝ',
                            'ᱯᱟᱹᱛᱷᱤ ᱨᱟᱢ ᱞᱮᱱᱟ',
                            'ᱯᱟᱹᱱᱤ ᱨᱮᱜᱩᱞᱚᱜ ᱞᱮᱱᱟ'
                        ],
                        food: [
                            'ᱴᱮᱞ ᱟᱨ ᱡᱩᱝᱠ ᱯᱷᱚᱴ ᱵᱟᱝ',
                            'ᱦᱟᱞᱠᱟ ᱯᱷᱚᱡᱚᱱ ᱞᱮᱱᱟ',
                            'ORS, ᱠᱚᱢᱚᱱᱤᱴ ᱯᱟᱹᱱᱤ, ᱯᱟᱯᱤᱭᱟ ᱯᱚᱛᱷᱟᱹᱭ ᱡᱩᱭᱥ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱯᱟᱯᱤᱭᱟ ᱯᱚᱛᱷᱟᱹᱭ ᱡᱩᱭᱥ',
                            'ᱜᱤᱞᱚᱭ ᱡᱩᱭᱥ'
                        ],
                        homemade: [
                            'ᱴᱩᱞᱥᱤ + ᱵᱟᱝᱠᱟᱹᱨ ᱜᱚᱱᱚᱛᱚ',
                            'ᱯᱚᱱᱟᱢᱮᱲ ᱡᱩᱥ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ᱥᱚᱢ ᱟᱦᱟᱸᱴ ᱡᱮᱞᱟᱭ ᱵᱟᱝ',
                            'ᱢᱟᱪᱷᱚᱨ ᱜᱚᱲᱤᱧ ᱦᱮᱱᱟᱭ ᱠᱚ ᱞᱮᱱᱟ',
                            'ᱰᱮᱝᱜᱩ ᱠᱚᱢᱚᱱ ᱵᱟᱝ ᱵᱟᱲᱟᱭ'
                        ],
                        food: [
                            'ᱠᱷᱤᱪᱤ, ᱯᱚᱨᱡ, ᱥᱩᱯ',
                            'ᱠᱟᱯᱷᱤᱱ ᱟᱨ ᱚᱞᱠᱚᱣᱞ ᱵᱟᱝ',
                            'ᱠᱤᱣᱤ, ᱯᱟᱯᱤᱭᱟ, ᱜᱩᱣᱟ, ᱚᱨᱡ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱯᱟᱯᱤᱭᱟ ᱯᱚᱛᱷᱟᱹᱭ ᱡᱩᱭᱥ',
                            'ᱜᱤᱞᱚᱭ ᱟᱨ ᱚᱞᱮᱣᱮᱨᱟ ᱜᱚᱱᱚᱛᱚ'
                        ],
                        homemade: [
                            'ᱢᱮᱛᱷᱤ ᱴᱤ (ᱜᱮᱱᱰᱚᱨ) ᱜᱚᱱᱚᱛᱚ',
                            'ᱫᱷᱟᱱᱤᱭᱟ ᱯᱚᱛᱷᱟᱹᱭ ᱡᱩᱭᱥ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ᱯᱩᱨᱟ ᱨᱟᱢ',
                            'ᱚᱠᱟᱛᱟ ᱦᱮᱸᱞ ᱠᱟᱢ ᱵᱟᱝ',
                            'ᱯᱞᱮᱴᱞᱮᱴ ᱡᱟᱜᱟᱱ ᱵᱟᱲᱟᱭ'
                        ],
                        food: [
                            'ᱦᱟᱞᱠᱟ ᱯᱷᱚᱡᱚᱱ',
                            'ᱚᱨᱡ, ᱞᱮᱢᱚᱱ ᱜᱚᱱᱚᱛᱚ',
                            'ᱯᱟᱹᱱᱤ ᱟᱹᱨ ᱚᱴᱚ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱯᱟᱯᱤᱭᱟ + ᱜᱤᱞᱚᱭ + ᱴᱩᱞᱥᱤ ᱜᱚᱱᱚᱛᱚ',
                            'ᱟᱥᱣᱜᱟᱱᱫᱟ ᱨᱮ ᱠᱷᱟᱴᱤ ᱛᱚᱞᱤ'
                        ],
                        homemade: [
                            'ᱵᱚᱞᱤᱰ ᱨᱟᱭᱥ ᱯᱟᱱᱤ',
                            'ᱵᱟᱠᱽᱨᱤ ᱢᱤᱞᱠ ᱡᱩᱥ'
                        ]
                    }
                }
            }
        }
    },
    'Sickle Cell Disease': {
        en: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'Avoid strenuous physical activity',
                            'Stay warm and avoid exposure to cold',
                            'Get enough rest and sleep daily'
                        ],
                        food: [
                            'Avoid junk and processed foods',
                            'Limit foods high in saturated fats',
                            'Maintain a balanced diet with fruits and vegetables'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Ashwagandha powder with warm milk',
                            'Giloy juice for immunity'
                        ],
                        homemade: [
                            'Drink beetroot and carrot juice for blood health',
                            'Soaked black raisins every morning'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'Avoid dehydration – drink enough water daily',
                            'Do not skip regular medical check-ups',
                            'Avoid smoking and alcohol completely'
                        ],
                        food: [
                            'Consume iron-rich foods like spinach, beetroot, pomegranate',
                            'Avoid fried and oily food',
                            'Eat small, frequent meals'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Amla juice daily for iron and vitamin C',
                            'Shatavari with honey to strengthen the body'
                        ],
                        homemade: [
                            'Pomegranate juice daily',
                            'Warm turmeric milk at night'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'Strictly avoid over-exertion and fatigue',
                            'Keep body hydrated at all times',
                            'Immediate hospital care during pain crisis'
                        ],
                        food: [
                            'Soft, easily digestible meals',
                            'Fruits like guava, orange, kiwi for vitamin C',
                            'Plenty of liquids, soups, juices'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Combination of Ashwagandha + Giloy + Amla',
                            'Guduchi and Tulsi decoction'
                        ],
                        homemade: [
                            'Leafy greens soup (spinach, drumstick leaves)',
                            'Dates and jaggery water for energy'
                        ]
                    }
                }
            }
        },
        hi: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'भारी शारीरिक काम से बचें',
                            'ठंड से बचें और शरीर को गर्म रखें',
                            'पर्याप्त नींद और आराम लें'
                        ],
                        food: [
                            'जंक और प्रोसेस्ड फूड से बचें',
                            'सैचुरेटेड फैट वाले भोजन कम लें',
                            'फल और सब्ज़ियों वाला संतुलित आहार लें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'अश्वगंधा चूर्ण दूध के साथ',
                            'गिलोय का रस प्रतिरक्षा के लिए'
                        ],
                        homemade: [
                            'चुकंदर और गाजर का जूस पिएँ',
                            'भीगे हुए काले किशमिश सुबह खाएँ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'डिहाइड्रेशन से बचने के लिए पर्याप्त पानी पिएँ',
                            'नियमित जांच कराते रहें',
                            'धूम्रपान और शराब से पूरी तरह बचें'
                        ],
                        food: [
                            'पालक, चुकंदर, अनार जैसे आयरन वाले भोजन खाएँ',
                            'तली-भुनी चीज़ों से बचें',
                            'छोटे-छोटे अंतराल पर भोजन करें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'आंवला रस रोज़ लें',
                            'शतावरी और शहद शरीर को मज़बूत करने के लिए'
                        ],
                        homemade: [
                            'अनार का रस रोज़ाना',
                            'रात में हल्दी वाला दूध'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'अत्यधिक थकान और परिश्रम से बचें',
                            'शरीर को हमेशा हाइड्रेटेड रखें',
                            'दर्द के समय तुरंत अस्पताल जाएँ'
                        ],
                        food: [
                            'हल्का और आसानी से पचने वाला भोजन',
                            'अमरूद, संतरा, कीवी जैसे विटामिन C वाले फल',
                            'ज्यादा मात्रा में तरल पदार्थ और जूस लें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'अश्वगंधा + गिलोय + आंवला का मिश्रण',
                            'गुडूची और तुलसी का काढ़ा'
                        ],
                        homemade: [
                            'पालक और सहजन पत्तों का सूप',
                            'खजूर और गुड़ का पानी'
                        ]
                    }
                }
            }
        },
        od: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ଭାରୀ କାମ କରନ୍ତୁ ନାହିଁ',
                            'ଶରୀରକୁ ଠଣ୍ଡାରୁ ସୁରକ୍ଷିତ ରଖନ୍ତୁ',
                            'ପର୍ଯ୍ୟାପ୍ତ ବିଶ୍ରାମ କରନ୍ତୁ'
                        ],
                        food: [
                            'ଜଙ୍କ ଫୁଡ୍ ଏବଂ ପ୍ରୋସେସ୍ଡ ଖାଦ୍ୟ ନଖାନ୍ତୁ',
                            'ଘି/ତେଲିଆ ଖାଦ୍ୟ ହ୍ରାସ କରନ୍ତୁ',
                            'ଫଳ ଓ ସବୁଜି ସହିତ ସନ୍ତୁଳିତ ଆହାର'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଅଶ୍ୱଗନ୍ଧା ଚୂର୍ଣ୍ଣ ଦୁଧ ସହିତ',
                            'ଗିଲୋୟ ରସ ପ୍ରତିରୋଧକ ପାଇଁ'
                        ],
                        homemade: [
                            'ବିଟ୍ ଏବଂ ଗାଜର ରସ',
                            'ଭିଜା କଳା କିଶମିଶ ସକାଳେ ଖାନ୍ତୁ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ଡିହାଇଡ୍ରେସନ୍ ରୁ ବଞ୍ଚନ୍ତୁ – ପାଣି ପିଆ',
                            'ନିୟମିତ ଚିକିତ୍ସା ପରୀକ୍ଷା କରନ୍ତୁ',
                            'ଧୁମ୍ରପାନ ଓ ମଦ୍ୟପାନ ବର୍ଜନ କରନ୍ତୁ'
                        ],
                        food: [
                            'ପାଳଙ୍ଗ, ବିଟ୍, ଅନାର ଭଳି ଆୟରନ୍ ଯୁକ୍ତ ଖାଦ୍ୟ',
                            'ଭଜା ଓ ତେଲିଆ ଖାଦ୍ୟ ବର୍ଜନ',
                            'ଛୋଟ ଛୋଟ ଭୋଜନ କରନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଆଁବଲା ରସ ଦିନ ସବୁ',
                            'ଶତାଭରୀ ମଧୁ ସହିତ'
                        ],
                        homemade: [
                            'ଅନାର ରସ ପିଇବା',
                            'ହଳଦୀ ଦୁଧ ରାତିରେ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ଥକାନି ଓ ଅଧିକ କାମରୁ ବଞ୍ଚନ୍ତୁ',
                            'ଶରୀରକୁ ସବୁବେଳେ ହାଇଡ୍ରେଟ୍ କରନ୍ତୁ',
                            'ବେଦନା ସମୟରେ ହସ୍ପିଟାଲ୍ କୁ ଯାଆନ୍ତୁ'
                        ],
                        food: [
                            'ହଳକା ଓ ସହଜରେ ପଚେଇବା ଖାଦ୍ୟ',
                            'ଭିଟାମିନ C ଯୁକ୍ତ ଫଳ – ଅମ୍ବ, କମଳା',
                            'ଅଧିକ ପାଣି, ସୁପ୍, ଜୁସ୍'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଅଶ୍ୱଗନ୍ଧା + ଗିଲୋୟ + ଆଁବଲା',
                            'ଗୁଡୁଚି ଓ ତୁଳସୀ କାଢା'
                        ],
                        homemade: [
                            'ସାଗ ସୁପ୍ (ପାଳଙ୍ଗ, ସହଜନ ପତ୍ର)',
                            'ଖଜୁର ଓ ଗୁଡ଼ ପାଣି'
                        ]
                    }
                }
            }
        },
        sat: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ᱦᱮᱸᱞ ᱠᱟᱢ ᱵᱟᱝ',
                            'ᱛᱚᱦᱚᱲ ᱥᱮ ᱵᱟᱝ ᱟᱹᱨ ᱵᱟᱲᱟᱭ ᱠᱚ ᱞᱮᱱᱟ',
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱨᱟᱢ ᱞᱮᱱᱟ'
                        ],
                        food: [
                            'ᱡᱩᱝᱠ ᱟᱨ ᱯᱨᱚᱥᱮᱥᱰ ᱯᱷᱚᱴ ᱵᱟᱝ',
                            'ᱥᱮᱪᱩᱨᱮᱴᱮᱰ ᱯᱷᱟᱴ ᱥᱮᱱᱟ',
                            'ᱯᱟᱹᱞ ᱟᱨ ᱥᱮᱵᱽᱡᱤ ᱞᱮᱱᱟ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱟᱥᱸᱣᱜᱟᱱᱫᱟ ᱪᱩᱨᱱ ᱫᱩᱦ ᱛᱮᱱᱟᱭ',
                            'ᱜᱤᱞᱚᱭ ᱡᱩᱭᱥ'
                        ],
                        homemade: [
                            'ᱵᱤᱴ ᱟᱨ ᱜᱟᱡᱟᱨ ᱡᱩᱭᱥ',
                            'ᱠᱟᱞᱮ ᱠᱤᱥᱢᱤᱥ ᱟᱞᱮᱢᱟ ᱠᱟᱭ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ᱯᱟᱹᱱᱤ ᱡᱟᱜᱟᱱ ᱵᱟᱲᱟᱭ',
                            'ᱛᱤᱡᱤᱠᱤᱥ ᱡᱚᱜ ᱪᱮᱠ ᱞᱮᱱᱟ',
                            'ᱠᱚᱸᱯᱞᱤᱴᱤ ᱱᱤᱢᱤᱝ ᱟᱹᱨ ᱟᱞᱠᱚᱣᱞ ᱵᱟᱝ'
                        ],
                        food: [
                            'ᱟᱭᱨᱟᱱ ᱥᱮᱱᱟ ᱯᱷᱚᱴ ᱟᱹᱨ ᱡᱩᱭᱥ',
                            'ᱴᱮᱞᱤᱭᱟ ᱵᱟᱝ',
                            'ᱪᱟᱞᱟᱭ ᱯᱷᱨᱮᱠᱩᱭᱤᱟᱨ ᱯᱟᱹᱱᱤ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱟᱹᱝᱵᱟᱞᱟ ᱡᱩᱭᱥ',
                            'ᱥᱟᱴᱟᱣᱨᱤ ᱥᱮᱱᱟ ᱠᱟᱹᱢᱤ'
                        ],
                        homemade: [
                            'ᱯᱚᱱᱟᱢᱮᱲ ᱡᱩᱭᱥ',
                            'ᱦᱚᱞᱫᱤ ᱢᱤᱞᱠ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ᱟᱞᱟᱭ ᱦᱮᱸᱞ ᱵᱟᱝ',
                            'ᱦᱟᱭᱫᱨᱮᱴ ᱵᱟᱲᱟᱭ',
                            'ᱯᱟᱭᱱ ᱠᱨᱭᱤᱥ ᱞᱮᱛᱟ ᱦᱚᱥᱯᱤᱴᱟᱞ ᱡᱟᱭ'
                        ],
                        food: [
                            'ᱦᱟᱞᱠᱟ ᱯᱷᱚᱡᱚᱱ',
                            'ᱣᱤᱴᱟᱢᱤᱱ C ᱯᱷᱚᱞ',
                            'ᱟᱹᱨᱟᱴᱚ ᱯᱟᱹᱱᱤ ᱟᱹᱨ ᱡᱭᱩᱥ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱟᱥᱸᱣᱜᱟᱱᱫᱟ + ᱜᱤᱞᱚᱭ + ᱟᱹᱝᱵᱟᱞᱟ',
                            'ᱜᱩᱫᱩᱪᱤ ᱟᱨ ᱴᱩᱞᱥᱤ ᱜᱚᱱᱚᱛᱚ'
                        ],
                        homemade: [
                            'ᱥᱟᱜ ᱥᱩᱯ (ᱯᱟᱞᱟᱝ, ᱥᱟᱦᱡᱟᱱ)',
                            'ᱫᱟᱴᱮᱥ ᱟᱨ ᱡᱟᱜᱮᱨᱭ ᱯᱟᱹᱱᱤ'
                        ]
                    }
                }
            }
        }
    },
    Tuberculosis: {
        en: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'Avoid overexertion and get adequate rest',
                            'Cover mouth while coughing to prevent spread',
                            'Maintain proper ventilation in living space'
                        ],
                        food: [
                            'Avoid alcohol and smoking',
                            'Limit oily and junk food',
                            'Eat protein-rich food like pulses, eggs, milk'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Ashwagandha with warm milk for strength',
                            'Licorice (mulethi) tea to soothe lungs'
                        ],
                        homemade: [
                            'Turmeric milk daily at night',
                            'Ginger and honey mixture for cough relief'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'Do not skip prescribed TB medicines',
                            'Avoid close contact with infants and elderly',
                            'Practice deep breathing exercises gently'
                        ],
                        food: [
                            'Increase intake of green leafy vegetables',
                            'Eat small but frequent nutritious meals',
                            'Avoid cold drinks and refrigerated foods'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Pippali (long pepper) powder with honey',
                            'Guduchi (Giloy) juice daily for immunity'
                        ],
                        homemade: [
                            'Warm soup (vegetable or chicken) for strength',
                            'Boiled eggs or paneer for protein'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'Strict adherence to complete TB treatment',
                            'Avoid heavy physical activity',
                            'Hospital care during severe weakness or breathing difficulty'
                        ],
                        food: [
                            'Soft, easily digestible high-protein foods',
                            'Fruits like guava, papaya, and orange for vitamin C',
                            'Plenty of fluids, soups, and warm water'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Chyawanprash daily to improve lung function',
                            'Tulsi and black pepper decoction'
                        ],
                        homemade: [
                            'Garlic milk (boiled garlic in milk)',
                            'Steam inhalation with mint leaves'
                        ]
                    }
                }
            }
        },
        hi: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'अत्यधिक परिश्रम से बचें और पर्याप्त आराम करें',
                            'खाँसते समय मुँह ढकें ताकि संक्रमण न फैले',
                            'रहने की जगह हवादार रखें'
                        ],
                        food: [
                            'शराब और धूम्रपान से बचें',
                            'तेल और जंक फूड कम करें',
                            'दाल, अंडा, दूध जैसे प्रोटीन वाले भोजन खाएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'अश्वगंधा दूध के साथ लें',
                            'मुलेठी की चाय फेफड़ों के लिए लाभकारी'
                        ],
                        homemade: [
                            'रात को हल्दी वाला दूध',
                            'अदरक और शहद का मिश्रण खाँसी के लिए'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'TB की दवाइयाँ कभी न छोड़ें',
                            'बच्चों और बुजुर्गों से नज़दीकी संपर्क से बचें',
                            'हल्के श्वास अभ्यास करें'
                        ],
                        food: [
                            'हरी पत्तेदार सब्ज़ियाँ खाएँ',
                            'छोटे-छोटे पौष्टिक भोजन करें',
                            'ठंडे पेय और फ्रिज का खाना न खाएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'पिप्पली चूर्ण शहद के साथ',
                            'गिलोय का रस प्रतिदिन'
                        ],
                        homemade: [
                            'गर्म सूप (सब्ज़ी या चिकन)',
                            'उबला अंडा या पनीर प्रोटीन के लिए'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'पूरी दवा समय पर लें',
                            'भारी काम से बचें',
                            'कमज़ोरी या सांस की तकलीफ में अस्पताल जाएँ'
                        ],
                        food: [
                            'हल्का और पचने वाला प्रोटीन युक्त भोजन',
                            'अमरूद, पपीता, संतरा जैसे विटामिन C वाले फल',
                            'अधिक तरल पदार्थ और गर्म पानी'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'च्यवनप्राश रोज़ाना',
                            'तुलसी और काली मिर्च का काढ़ा'
                        ],
                        homemade: [
                            'लहसुन दूध',
                            'पुदीना की भाप लेना'
                        ]
                    }
                }
            }
        },
        od: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ଅଧିକ କାମରୁ ବଞ୍ଚନ୍ତୁ, ବିଶ୍ରାମ କରନ୍ତୁ',
                            'କାଶି ସମୟରେ ମୁହଁ ଢାକନ୍ତୁ',
                            'ବାସସ୍ଥାନକୁ ହାୱା ଥିବାରେ ରଖନ୍ତୁ'
                        ],
                        food: [
                            'ମଦ୍ୟପାନ ଓ ଧୁମ୍ରପାନ ବର୍ଜନ କରନ୍ତୁ',
                            'ତେଲିଆ ଓ ଜଙ୍କ ଖାଦ୍ୟ ବର୍ଜନ',
                            'ଡାଲି, ଡିମ୍, ଦୁଗ୍ଧ ଭଳି ପ୍ରୋଟିନ୍ ଖାଦ୍ୟ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଅଶ୍ୱଗନ୍ଧା ଦୁଗ୍ଧ ସହିତ',
                            'ମୁଲେଠି ଚା'
                        ],
                        homemade: [
                            'ହଳଦୀ ଦୁଗ୍ଧ',
                            'ଅଦା-ମଧୁ ମିଶ୍ରଣ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'TB ଔଷଧ କେବେ ଛାଡନ୍ତୁନି',
                            'ଶିଶୁ ଓ ବୃଦ୍ଧଙ୍କ ସହିତ ନିକଟ ସଂସ୍ପର୍ଶ ବର୍ଜନ',
                            'ସହଜ ଶ୍ୱାସ ଅଭ୍ୟାସ କରନ୍ତୁ'
                        ],
                        food: [
                            'ସବୁଜ ପତ୍ର ଶାଗ ସେବନ କରନ୍ତୁ',
                            'ଛୋଟ ଛୋଟ ପୌଷ୍ଟିକ ଖାଦ୍ୟ',
                            'ଠଣ୍ଡା ପାନୀୟ ଏବଂ ଫ୍ରିଜର ଖାଦ୍ୟ ବର୍ଜନ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ପିପ୍ପଳି ଚୁରା ମଧୁ ସହିତ',
                            'ଗୁଡୁଚି (ଗିଲୋୟ) ରସ'
                        ],
                        homemade: [
                            'ଗରମ ସୁପ୍',
                            'ଉବା ଡିମ୍ ବା ପନିର'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ସମ୍ପୂର୍ଣ୍ଣ ଔଷଧ ଖାଇବା',
                            'ଭାରି କାମ ବର୍ଜନ',
                            'ଶ୍ୱାସକଷ୍ଟ ହେଲେ ହସ୍ପିଟାଲ୍ କୁ ଯାଆନ୍ତୁ'
                        ],
                        food: [
                            'ସହଜରେ ପଚିବା ପ୍ରୋଟିନ୍ ଖାଦ୍ୟ',
                            'ଭିଟାମିନ୍ C ଫଳ – ଅମ୍ବ, ପପିତା, କମଳା',
                            'ପ୍ରଚୁର ପାଣି, ସୁପ୍'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଚ୍ୟବନପ୍ରାଶ ପ୍ରତିଦିନ',
                            'ତୁଳସୀ ଓ କଳା ମରିଚ କାଢା'
                        ],
                        homemade: [
                            'ଲସୁଣ ଦୁଗ୍ଧ',
                            'ପୁଦିନା ଭାପ'
                        ]
                    }
                }
            }
        },
        sat: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ᱦᱮᱸᱞ ᱠᱟᱢ ᱵᱟᱝ ᱟᱨ ᱵᱟᱹᱲᱛᱤᱭ ᱞᱮᱱᱟ',
                            'ᱠᱩᱠᱩᱥ ᱠᱷᱟᱹᱥ ᱥᱮ ᱢᱚᱱᱮ ᱡᱚᱦᱟᱸᱭ',
                            'ᱵᱟᱲᱟᱭ ᱠᱚ ᱪᱤᱠᱤᱥᱮᱱᱚ ᱡᱮᱞᱮᱭ ᱡᱟᱭ'
                        ],
                        food: [
                            'ᱢᱚᱰ ᱟᱨ ᱦᱟᱞᱵᱟᱱᱮ ᱵᱟᱝ',
                            'ᱴᱮᱞᱤᱭᱟ ᱟᱨ ᱡᱩᱝᱠ ᱯᱷᱚᱴ ᱵᱟᱝ',
                            'ᱯᱨᱚᱴᱤᱱ ᱯᱷᱚᱴ ᱟᱹᱯᱟᱹᱲ ᱞᱮᱱᱟ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱟᱥᱸᱣᱜᱟᱱᱫᱟ ᱫᱩᱦ ᱛᱮᱱᱟᱭ',
                            'ᱢᱩᱞᱮᱛᱷᱤ ᱪᱟᱭ'
                        ],
                        homemade: [
                            'ᱦᱟᱞᱫᱤ ᱫᱩᱦ',
                            'ᱜᱤᱝᱡᱨ ᱟᱨ ᱦᱚᱱᱤ ᱛᱮᱱᱟᱭ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'TB ᱥᱮᱴᱟᱠᱤᱱᱟᱜ ᱟᱪᱷᱟᱸᱣ ᱵᱟᱝ',
                            'ᱡᱟᱦᱟᱸ ᱠᱟᱹᱞᱤ ᱟᱨ ᱵᱩᱡᱟᱨᱜᱤᱭᱮᱱᱚ ᱵᱟᱝ',
                            'ᱦᱮᱞᱠᱮ ᱵᱨᱤᱴᱷ ᱟᱯᱷᱟᱭᱮᱥ'
                        ],
                        food: [
                            'ᱥᱟᱹᱵᱩᱡ ᱟᱨ ᱥᱮᱵᱽᱡᱤ ᱥᱮᱱᱟ',
                            'ᱪᱟᱞᱟᱭ ᱯᱟᱹᱱᱤ',
                            'ᱴᱚᱸᱰᱤ ᱥᱮᱱᱟ ᱯᱮᱭ ᱵᱟᱝ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱯᱤᱯᱚᱞᱤ ᱪᱚᱱ ᱦᱚᱱᱤ ᱛᱮᱱᱟᱭ',
                            'ᱜᱩᱫᱩᱪᱤ ᱡᱩᱭᱥ'
                        ],
                        homemade: [
                            'ᱥᱩᱯᱷ',
                            'ᱟᱹᱱᱰᱤ ᱟᱨ ᱯᱟᱱᱤᱨ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ᱟᱪᱷᱟᱸᱣ ᱫᱚ ᱥᱟᱸᱡᱤᱢ ᱥᱟᱞᱟᱭ ᱛᱮᱱᱟᱭ',
                            'ᱦᱮᱸᱞ ᱠᱟᱢ ᱵᱟᱝ',
                            'ᱟᱸᱠᱟᱛᱷᱤ ᱟᱨ ᱢᱤᱠᱚᱞᱡᱤ ᱡᱟᱭᱮᱫ ᱦᱚᱥᱯᱤᱴᱟᱞ'
                        ],
                        food: [
                            'ᱦᱟᱞᱠᱟ ᱯᱚᱡᱟᱱ ᱯᱨᱚᱴᱤᱱ',
                            'ᱣᱤᱴᱟᱢᱤᱱ C ᱯᱷᱚᱞ – ᱜᱟᱹᱣᱟᱹ, ᱯᱟᱯᱤᱴᱟ, ᱚᱨᱡ',
                            'ᱯᱨᱟᱹᱪᱩᱨ ᱯᱟᱹᱱᱤ ᱟᱨ ᱥᱩᱯᱷ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱪᱭᱣᱟᱱᱯᱨᱟᱥ ᱫᱟᱞᱤ',
                            'ᱴᱩᱞᱥᱤ ᱟᱨ ᱵᱞᱮᱠ ᱯᱮᱨ ᱠᱚᱛᱚ'
                        ],
                        homemade: [
                            'ᱜᱟᱨᱞᱤᱠ ᱫᱩᱦ',
                            'ᱯᱩᱫᱤᱱᱟ ᱦᱤᱞᱚᱛᱚ'
                        ]
                    }
                }
            }
        }
    },
    'Scrub Typhus': {
        en: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'Avoid exposure to bushes and grassy areas',
                            'Rest adequately, avoid strenuous activity',
                            'Keep bite area clean and covered'
                        ],
                        food: [
                            'Avoid spicy and oily food',
                            'Take easily digestible food like khichdi',
                            'Drink sufficient warm water'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Giloy juice to boost immunity',
                            'Neem decoction for fever and infection'
                        ],
                        homemade: [
                            'Tulsi and ginger tea',
                            'Warm turmeric milk at night'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'Avoid self-medication, follow doctor advice',
                            'Maintain proper hygiene and cleanliness',
                            'Do not expose to cold weather suddenly'
                        ],
                        food: [
                            'Include green leafy vegetables',
                            'Consume fruits rich in vitamin C like oranges and guava',
                            'Avoid junk food and alcohol'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Ashwagandha for strength',
                            'Guduchi (Giloy) with honey'
                        ],
                        homemade: [
                            'Lemon water with honey for hydration',
                            'Light vegetable soups'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'Strict bed rest is necessary',
                            'Hospital care may be required if symptoms worsen',
                            'Monitor breathing and neurological symptoms carefully'
                        ],
                        food: [
                            'Soft, semi-solid foods like porridge and dal',
                            'Plenty of fluids – ORS, soups, juices',
                            'Fresh fruits for recovery'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Chyawanprash to build immunity',
                            'Tulsi and black pepper decoction'
                        ],
                        homemade: [
                            'Garlic with warm milk',
                            'Ginger-honey mixture for cough and weakness'
                        ]
                    }
                }
            }
        },
        hi: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'झाड़ियों और घास वाले क्षेत्रों से बचें',
                            'पर्याप्त आराम करें, भारी काम न करें',
                            'काटे हुए हिस्से को साफ और ढका रखें'
                        ],
                        food: [
                            'मसालेदार और तैलीय भोजन न लें',
                            'खिचड़ी जैसे हल्के भोजन लें',
                            'गुनगुना पानी पिएं'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'गिलोय का रस प्रतिरोधक क्षमता बढ़ाने के लिए',
                            'नीम का काढ़ा बुखार और संक्रमण के लिए'
                        ],
                        homemade: [
                            'तुलसी-अदरक की चाय',
                            'रात को हल्दी वाला दूध'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'स्व-औषधि न लें, डॉक्टर की सलाह मानें',
                            'साफ-सफाई बनाए रखें',
                            'अचानक ठंडे मौसम में न निकलें'
                        ],
                        food: [
                            'हरी पत्तेदार सब्जियाँ खाएँ',
                            'संतरा, अमरूद जैसे विटामिन C वाले फल खाएँ',
                            'जंक फूड और शराब से बचें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'अश्वगंधा ताकत के लिए',
                            'गिलोय का रस शहद के साथ'
                        ],
                        homemade: [
                            'नींबू-पानी और शहद',
                            'हल्का सब्ज़ी का सूप'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'सख्त बेड रेस्ट ज़रूरी है',
                            'लक्षण बढ़ने पर अस्पताल में भर्ती हों',
                            'सांस और स्नायु संबंधी लक्षण पर ध्यान दें'
                        ],
                        food: [
                            'दलिया और दाल जैसे हल्के भोजन लें',
                            'ORS, सूप और जूस पर्याप्त मात्रा में पिएं',
                            'ताज़े फल खाएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'च्यवनप्राश प्रतिदिन लें',
                            'तुलसी और काली मिर्च का काढ़ा'
                        ],
                        homemade: [
                            'लहसुन दूध के साथ',
                            'अदरक-शहद का मिश्रण'
                        ]
                    }
                }
            }
        },
        od: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ଜୁଡା ଓ ଘାସ ଅଞ୍ଚଳରୁ ଦୂରେ ରୁହନ୍ତୁ',
                            'ବିଶ୍ରାମ କରନ୍ତୁ, ଭାରି କାମ ନକରନ୍ତୁ',
                            'କାଟା ଅଂଶ ସଫା ଏବଂ ଢାକି ରଖନ୍ତୁ'
                        ],
                        food: [
                            'ମସଲା ଓ ତେଲିଆ ଖାଦ୍ୟ ବର୍ଜନ',
                            'ଖିଚଡି ପରି ହଳକା ଖାଦ୍ୟ ଖାନ୍ତୁ',
                            'ଗୁଣଗୁଣିଆ ପାଣି ପିଆନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଗୁଡୁଚି (ଗିଲୋୟ) ରସ',
                            'ନିମ କାଢା'
                        ],
                        homemade: [
                            'ତୁଳସୀ-ଅଦା ଚା',
                            'ହଳଦୀ ଦୁଗ୍ଧ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ସ୍ୱ-ଔଷଧ ଖାଇବେନି, ଡାକ୍ତରଙ୍କୁ ମାନନ୍ତୁ',
                            'ସ୍ୱଚ୍ଛତା ରଖନ୍ତୁ',
                            'ଅଚାନକ ଠଣ୍ଡାରେ ନଯାଆନ୍ତୁ'
                        ],
                        food: [
                            'ସବୁଜ ପତ୍ର ଶାଗ ସେବନ କରନ୍ତୁ',
                            'କମଳା, ଅମ୍ବୁଲା, ଅମ୍ବ ପରି ଭିଟାମିନ C ଫଳ',
                            'ଜଙ୍କ ଫୁଡ୍ ଓ ମଦ୍ୟପାନ ବର୍ଜନ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଅଶ୍ୱଗନ୍ଧା',
                            'ଗୁଡୁଚି (ଗିଲୋୟ) ରସ ମଧୁ ସହିତ'
                        ],
                        homemade: [
                            'ଲେମ୍ମ ପାଣି ମଧୁ ସହିତ',
                            'ହଳକା ସବ୍ଜୀ ସୁପ୍'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'କଠୋର ବେଡ୍ ରେଷ୍ଟ ଆବଶ୍ୟକ',
                            'ଲକ୍ଷଣ ବଢିଲେ ହସ୍ପିଟାଲରେ ଯାଆନ୍ତୁ',
                            'ଶ୍ୱାସ ଓ ସ୍ନାୟୁରୋଗୀୟ ଲକ୍ଷଣ ଧ୍ୟାନରେ ରଖନ୍ତୁ'
                        ],
                        food: [
                            'ଦଲିଆ, ଡାଲି ପରି ଖାଦ୍ୟ',
                            'ORS, ସୁପ୍, ରସ',
                            'ତାଜା ଫଳ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଚ୍ୟବନପ୍ରାଶ',
                            'ତୁଳସୀ-କଳାମରିଚ କାଢା'
                        ],
                        homemade: [
                            'ରସୁଣ ଦୁଗ୍ଧ',
                            'ଅଦା-ମଧୁ ମିଶ୍ରଣ'
                        ]
                    }
                }
            }
        },
        sat: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ᱡᱩᱰᱤ ᱟᱨ ᱠᱩᱡᱩᱲ ᱨᱮᱭᱚᱱ ᱵᱟᱝ',
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱞᱮᱱᱟ, ᱦᱮᱸᱞ ᱠᱟᱢ ᱵᱟᱝ',
                            'ᱠᱟᱴᱟ ᱚᱱᱥ ᱠᱚ ᱯᱟᱲᱟᱜ ᱟᱨ ᱵᱟᱹᱲᱛᱤᱭ ᱞᱮᱱᱟ'
                        ],
                        food: [
                            'ᱢᱟᱥᱟᱞᱮ ᱟᱨ ᱴᱮᱞᱤᱭᱟ ᱯᱷᱚᱴ ᱵᱟᱝ',
                            'ᱠᱷᱤᱪᱤᱫᱤ ᱠᱚ ᱥᱮᱱᱟ',
                            'ᱜᱩᱱᱩᱜᱩᱱᱟ ᱯᱟᱱᱤ ᱯᱤᱭᱟᱹᱱ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱜᱤᱞᱚᱭ ᱡᱩᱭᱥ',
                            'ᱱᱤᱢ ᱠᱟᱛᱷᱚ'
                        ],
                        homemade: [
                            'ᱴᱩᱞᱥᱤ ᱟᱨ ᱜᱤᱝᱡᱨ ᱴᱤ',
                            'ᱦᱟᱞᱫᱤ ᱫᱩᱦ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ᱟᱪᱷᱟᱸᱣ ᱵᱟᱝ, ᱰᱚᱠᱴᱚᱨ ᱠᱷᱟᱹᱞ ᱟᱭ',
                            'ᱥᱚᱯᱟᱴᱷ ᱠᱚ ᱵᱟᱝ',
                            'ᱴᱷᱟᱹᱱᱰᱟ ᱟᱠᱟᱱᱟ ᱡᱟᱭᱮᱫ ᱵᱟᱝ'
                        ],
                        food: [
                            'ᱥᱟᱹᱵᱩᱡ ᱟᱨ ᱥᱮᱵᱽᱡᱤ ᱥᱮᱱᱟ',
                            'ᱣᱤᱴᱟᱢᱤᱱ C ᱯᱷᱚᱞ – ᱚᱨᱡ, ᱜᱟᱣᱟᱹ',
                            'ᱡᱩᱝᱠ ᱯᱷᱚᱴ ᱟᱨ ᱢᱚᱰ ᱵᱟᱝ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱟᱥᱸᱣᱜᱟᱱᱫᱟ',
                            'ᱜᱩᱫᱩᱪᱤ ᱡᱩᱭᱥ ᱦᱚᱱᱤ ᱛᱮᱱᱟᱭ'
                        ],
                        homemade: [
                            'ᱞᱮᱢᱚᱱ ᱯᱟᱱᱤ ᱟᱨ ᱦᱚᱱᱤ',
                            'ᱥᱩᱯᱷ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ᱥᱮᱠᱴᱨᱤᱠ ᱵᱮᱰ ᱨᱮᱥᱴ',
                            'ᱦᱚᱥᱯᱤᱴᱟᱞ ᱠᱚ ᱦᱟᱪᱟᱭ',
                            'ᱵᱨᱤᱴᱷᱤᱝ ᱟᱨ ᱱᱤᱭᱚᱨᱚᱞᱚᱠᱤᱭᱚᱞ ᱠᱚ ᱥᱮᱱᱟᱭ'
                        ],
                        food: [
                            'ᱥᱚᱯᱷᱴ ᱯᱚᱡᱟᱱ ᱯᱷᱚᱴ – ᱯᱚᱨᱚᱡ, ᱫᱟᱞ',
                            'ᱯᱨᱟᱹᱪᱩᱨ ᱯᱟᱹᱱᱤ – ORS, ᱥᱩᱯᱷ, ᱡᱭᱩᱥ',
                            'ᱟᱹᱛᱷᱤᱨ ᱯᱷᱚᱞ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱪᱭᱣᱟᱱᱯᱨᱟᱥ',
                            'ᱴᱩᱞᱥᱤ ᱟᱨ ᱵᱞᱮᱠ ᱯᱮᱨ ᱠᱚᱛᱚ'
                        ],
                        homemade: [
                            'ᱜᱟᱨᱞᱤᱠ ᱫᱩᱦ',
                            'ᱜᱤᱝᱡᱨ ᱦᱚᱱᱤ'
                        ]
                    }
                }
            }
        }
    },
    Leptospirosis: {
        en: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'Avoid contact with dirty or stagnant water',
                            'Take adequate rest and avoid over-exertion',
                            'Maintain personal hygiene and keep wounds covered'
                        ],
                        food: [
                            'Avoid street food and unhygienic meals',
                            'Eat light, easily digestible foods like porridge and khichdi',
                            'Drink boiled or filtered water only'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Giloy juice to strengthen immunity',
                            'Neem and tulsi decoction for infection control'
                        ],
                        homemade: [
                            'Turmeric milk before bedtime',
                            'Coconut water for hydration'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'Strict bed rest during fever',
                            'Avoid exposure to rain and contaminated areas',
                            'Do not ignore symptoms like red eyes, muscle pain, or jaundice'
                        ],
                        food: [
                            'Consume fruits rich in vitamin C (orange, guava)',
                            'Include vegetable soups and dal',
                            'Avoid alcohol and fried foods'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Guduchi (Giloy) with honey',
                            'Ashwagandha for strength and recovery'
                        ],
                        homemade: [
                            'ORS solution frequently',
                            'Lemon water with honey for hydration'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'Hospital care is necessary if symptoms worsen',
                            'Monitor kidney and liver functions closely',
                            'Avoid any strenuous activity until recovery'
                        ],
                        food: [
                            'Soft foods like khichdi, dalia, and porridge',
                            'Plenty of fluids – ORS, soups, juices',
                            'Fresh fruits to aid recovery'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Chyawanprash to build immunity',
                            'Tulsi and black pepper decoction'
                        ],
                        homemade: [
                            'Garlic with warm milk',
                            'Ginger-honey mixture for weakness'
                        ]
                    }
                }
            }
        },
        hi: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'गंदे या रुके हुए पानी से दूर रहें',
                            'पर्याप्त आराम करें, ज्यादा मेहनत न करें',
                            'व्यक्तिगत स्वच्छता रखें और घाव को ढककर रखें'
                        ],
                        food: [
                            'गंदा और अस्वच्छ भोजन न खाएं',
                            'दलिया और खिचड़ी जैसे हल्के भोजन लें',
                            'केवल उबला या फिल्टर किया हुआ पानी पिएं'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'गिलोय का रस प्रतिरोधक क्षमता बढ़ाने के लिए',
                            'नीम और तुलसी का काढ़ा संक्रमण के लिए'
                        ],
                        homemade: [
                            'रात को हल्दी वाला दूध',
                            'नारियल पानी'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'बुखार में बेड रेस्ट जरूरी है',
                            'बारिश और गंदे इलाकों से बचें',
                            'लाल आंखें, मांसपेशियों में दर्द, पीलिया जैसे लक्षणों को नज़रअंदाज़ न करें'
                        ],
                        food: [
                            'संतरा, अमरूद जैसे विटामिन C वाले फल खाएँ',
                            'सब्ज़ी का सूप और दाल लें',
                            'शराब और तला हुआ भोजन न लें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'गिलोय का रस शहद के साथ',
                            'अश्वगंधा ताकत के लिए'
                        ],
                        homemade: [
                            'ORS बार-बार पिएं',
                            'नींबू पानी शहद के साथ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'लक्षण बढ़ने पर अस्पताल की ज़रूरत होगी',
                            'किडनी और लिवर की जांच कराते रहें',
                            'पूरी तरह ठीक होने तक मेहनत वाले काम न करें'
                        ],
                        food: [
                            'दलिया, खिचड़ी जैसे हल्के भोजन',
                            'ORS, सूप और जूस अधिक पिएं',
                            'ताज़े फल खाएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'च्यवनप्राश रोज़ाना',
                            'तुलसी और काली मिर्च का काढ़ा'
                        ],
                        homemade: [
                            'लहसुन दूध के साथ',
                            'अदरक-शहद का मिश्रण'
                        ]
                    }
                }
            }
        },
        od: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ଗନ୍ଧା ପାଣି କିମ୍ବା ରୁକିଥିବା ପାଣିରୁ ଦୂରେ ରୁହନ୍ତୁ',
                            'ବିଶ୍ରାମ କରନ୍ତୁ, ଅଧିକ କଷ୍ଟ ନକରନ୍ତୁ',
                            'ବ୍ୟକ୍ତିଗତ ସ୍ୱଚ୍ଛତା ରଖନ୍ତୁ ଏବଂ ଘା’କୁ ଢାକି ରଖନ୍ତୁ'
                        ],
                        food: [
                            'ଅସ୍ୱଚ୍ଛ ଖାଦ୍ୟ ଖାଇବେନି',
                            'ଦଲିଆ, ଖିଚଡି ପରି ହଳକା ଖାଦ୍ୟ',
                            'ମାତ୍ର ଉବା କିମ୍ବା ଫିଲ୍ଟର୍ ପାଣି ପିଆନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଗୁଡୁଚି (ଗିଲୋୟ) ରସ',
                            'ନିମ-ତୁଳସୀ କାଢା'
                        ],
                        homemade: [
                            'ହଳଦୀ ଦୁଗ୍ଧ',
                            'ନଡିଆ ପାଣି'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ଜ୍ୱରରେ ବେଡ୍ ରେଷ୍ଟ ଆବଶ୍ୟକ',
                            'ବର୍ଷା ଓ ଗନ୍ଧା ସ୍ଥାନରୁ ଦୂରେ ରହନ୍ତୁ',
                            'ଲାଲ ଆଖି, ପେଶୀବେଦନା କିମ୍ବା କାମଳାରୋଗ ଲକ୍ଷଣକୁ ଅନଦେଆ କରିବେନି'
                        ],
                        food: [
                            'ସନ୍ତରା, ଅମ୍ବୁଲା ପରି ଭିଟାମିନ C ଫଳ',
                            'ସବ୍ଜିର ସୁପ୍, ଡାଲି',
                            'ମଦ୍ୟପାନ ଓ ତେଲିଆ ଖାଦ୍ୟ ବର୍ଜନ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଗୁଡୁଚି ମଧୁ ସହିତ',
                            'ଅଶ୍ୱଗନ୍ଧା'
                        ],
                        homemade: [
                            'ORS ପିଇବା',
                            'ଲେମ୍ମ ପାଣି ମଧୁ ସହିତ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ଲକ୍ଷଣ ବଢିଲେ ହସ୍ପିଟାଲରେ ଯିବା ଆବଶ୍ୟକ',
                            'କିଡନି ଓ ଲିଭର୍ ତଦନ୍ତ କରନ୍ତୁ',
                            'ପୂର୍ଣ୍ଣ ସୁସ୍ଥ ହେବା ପର୍ଯ୍ୟନ୍ତ କଷ୍ଟକର କାମ ନକରନ୍ତୁ'
                        ],
                        food: [
                            'ଖିଚଡି, ଦଲିଆ ପରି ଖାଦ୍ୟ',
                            'ORS, ସୁପ୍, ରସ ପିଇବା',
                            'ତାଜା ଫଳ ସେବନ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଚ୍ୟବନପ୍ରାଶ',
                            'ତୁଳସୀ-କଳାମରିଚ କାଢା'
                        ],
                        homemade: [
                            'ରସୁଣ ଦୁଗ୍ଧ ସହିତ',
                            'ଅଦା-ମଧୁ ମିଶ୍ରଣ'
                        ]
                    }
                }
            }
        },
        sat: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ᱜᱚᱱᱰᱮ ᱟᱨ ᱩᱠᱟᱹᱲ ᱯᱟᱱᱤ ᱵᱟᱝ',
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱞᱮᱱᱟ, ᱦᱮᱸᱞ ᱠᱟᱢ ᱵᱟᱝ',
                            'ᱥᱚᱯᱟᱴᱷ ᱞᱮᱱᱟ ᱟᱨ ᱜᱟᱹᱣ ᱯᱟᱲᱟᱜ ᱞᱮᱱᱟ'
                        ],
                        food: [
                            'ᱡᱚᱝᱠ ᱯᱷᱚᱴ ᱵᱟᱝ',
                            'ᱠᱷᱤᱪᱤᱫᱤ, ᱫᱟᱞᱤᱭᱟ ᱥᱮᱱᱟ',
                            'ᱵᱟᱝᱫᱚᱭ ᱟᱨ ᱯᱤᱞᱴᱟᱨ ᱯᱟᱱᱤ ᱵᱟᱝ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱜᱤᱞᱚᱭ ᱡᱩᱭᱥ',
                            'ᱱᱤᱢ-ᱴᱩᱞᱥᱤ ᱠᱟᱛᱷᱚ'
                        ],
                        homemade: [
                            'ᱦᱟᱞᱫᱤ ᱫᱩᱦ',
                            'ᱠᱚᱠᱩᱱᱴ ᱯᱟᱱᱤ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ᱡᱟᱹᱣᱨ ᱥᱟᱨᱤᱨ ᱵᱮᱰ ᱨᱮᱥᱴ',
                            'ᱨᱮᱭᱚᱱ ᱟᱨ ᱜᱚᱱᱰᱤ ᱠᱚ ᱵᱟᱝ',
                            'ᱟᱡᱚᱛ ᱨᱮᱭᱚᱱ ᱞᱮᱱᱟᱜ ᱟᱹᱱᱛᱤ ᱞᱤᱠᱟᱹᱛᱚᱱ ᱥᱮᱱᱟᱭ'
                        ],
                        food: [
                            'ᱣᱤᱴᱟᱢᱤᱱ C ᱯᱷᱚᱞ – ᱚᱨᱡ, ᱜᱟᱣᱟᱹ',
                            'ᱥᱩᱯᱷ, ᱫᱟᱞ',
                            'ᱢᱟᱰᱭ ᱟᱨ ᱦᱟᱹᱲᱤ ᱯᱷᱚᱴ ᱵᱟᱝ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱜᱩᱫᱩᱪᱤ (ᱜᱤᱞᱚᱭ) ᱦᱚᱱᱤ ᱛᱮᱱᱟᱭ',
                            'ᱟᱥᱸᱣᱜᱟᱱᱫᱟ'
                        ],
                        homemade: [
                            'ORS ᱯᱤᱭᱟᱹᱱ',
                            'ᱞᱮᱢᱚᱱ ᱯᱟᱱᱤ ᱦᱚᱱᱤ ᱛᱮᱱᱟᱭ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ᱦᱚᱥᱯᱤᱴᱟᱞ ᱠᱚ ᱦᱟᱪᱟᱭ',
                            'ᱠᱤᱰᱱᱤ ᱟᱨ ᱞᱤᱵᱚᱨ ᱢᱚᱱᱤᱴᱚᱨ ᱥᱮᱱᱟᱭ',
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱦᱟᱪᱟᱭ ᱥᱟᱨᱭᱤᱨ ᱠᱚ ᱵᱟᱝ'
                        ],
                        food: [
                            'ᱥᱚᱯᱷᱴ ᱯᱚᱡᱟᱱ – ᱠᱷᱤᱪᱤᱫᱤ, ᱫᱟᱞᱤᱭᱟ',
                            'ORS, ᱥᱩᱯᱷ, ᱡᱭᱩᱥ',
                            'ᱟᱹᱛᱷᱤᱨ ᱯᱷᱚᱞ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱪᱭᱣᱟᱱᱯᱨᱟᱥ',
                            'ᱴᱩᱞᱥᱤ-ᱵᱞᱮᱠ ᱯᱮᱨ ᱠᱟᱛᱷᱚ'
                        ],
                        homemade: [
                            'ᱜᱟᱨᱞᱤᱠ ᱫᱩᱦ',
                            'ᱜᱤᱝᱡᱨ ᱦᱚᱱᱤ'
                        ]
                    }
                }
            }
        }
    },
    'Viral Hepatitis': {
        en: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'Avoid strenuous physical activity',
                            'Maintain strict hygiene and hand washing',
                            'Do not share personal items like razors or toothbrushes'
                        ],
                        food: [
                            'Avoid oily, spicy, and junk food',
                            'Eat light meals like khichdi, porridge, dal',
                            'Drink only boiled or filtered water'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Bhumi Amla (Phyllanthus niruri) for liver health',
                            'Giloy juice to strengthen immunity'
                        ],
                        homemade: [
                            'Sugarcane juice (in moderation) for liver support',
                            'Coconut water for hydration'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'Take complete bed rest during jaundice',
                            'Avoid alcohol and smoking strictly',
                            'Do not take medicines without doctor’s advice'
                        ],
                        food: [
                            'Eat fruits like papaya, apple, pomegranate',
                            'Include vegetable soups and moong dal',
                            'Avoid fried and preserved foods'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Triphala powder with lukewarm water at night',
                            'Neem and tulsi decoction'
                        ],
                        homemade: [
                            'ORS solution frequently',
                            'Lemon water with honey'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'Hospital care required if jaundice worsens',
                            'Monitor liver function tests regularly',
                            'Avoid heavy exercise until complete recovery'
                        ],
                        food: [
                            'Soft bland foods like khichdi, dalia, porridge',
                            'Plenty of fluids – ORS, soups, juices',
                            'Fresh fruits to boost recovery'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Liv-52 or equivalent herbal formulations (doctor prescribed)',
                            'Chyawanprash in small doses for immunity'
                        ],
                        homemade: [
                            'Ginger-honey mixture for weakness',
                            'Buttermilk with roasted cumin'
                        ]
                    }
                }
            }
        },
        hi: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'भारी काम और मेहनत न करें',
                            'साफ-सफाई और हाथ धोने पर ध्यान दें',
                            'रेज़र या टूथब्रश जैसी चीज़ें साझा न करें'
                        ],
                        food: [
                            'तेल, मसाले और जंक फूड न खाएं',
                            'खिचड़ी, दलिया, दाल जैसे हल्के भोजन लें',
                            'सिर्फ उबला या फिल्टर किया पानी पिएं'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'भूमि आंवला जिगर के लिए',
                            'गिलोय का रस रोग प्रतिरोधक क्षमता के लिए'
                        ],
                        homemade: [
                            'गन्ने का रस (थोड़ा-थोड़ा)',
                            'नारियल पानी'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'पीलिया में पूरा बेड रेस्ट करें',
                            'शराब और धूम्रपान पूरी तरह बंद करें',
                            'डॉक्टर की सलाह के बिना दवा न लें'
                        ],
                        food: [
                            'पपीता, सेब, अनार जैसे फल खाएँ',
                            'सब्ज़ी का सूप और मूंग दाल लें',
                            'तला और पैकेट वाला खाना न खाएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'त्रिफला चूर्ण गुनगुने पानी के साथ',
                            'नीम और तुलसी का काढ़ा'
                        ],
                        homemade: [
                            'ORS बार-बार पिएं',
                            'शहद-नींबू पानी'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'पीलिया बढ़ने पर अस्पताल ज़रूरी',
                            'लिवर टेस्ट नियमित कराएँ',
                            'पूरी तरह ठीक होने तक भारी व्यायाम न करें'
                        ],
                        food: [
                            'खिचड़ी, दलिया जैसे हल्के भोजन',
                            'ORS, सूप और जूस',
                            'ताज़े फल'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'लिव-52 (डॉक्टर की सलाह से)',
                            'च्यवनप्राश कम मात्रा में'
                        ],
                        homemade: [
                            'अदरक-शहद',
                            'जीरा मिला छाछ'
                        ]
                    }
                }
            }
        },
        od: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ଭାରୀ କାମ କରିବେନି',
                            'ସ୍ୱଚ୍ଛତା ଓ ହାତ ଧୋଇବାରେ ଧ୍ୟାନ ଦିଅନ୍ତୁ',
                            'ରେଜର୍, ଦାନ୍ତମନ୍ଜନ ଇତ୍ୟାଦି ସାମଗ୍ରୀ ସେୟାର୍ କରିବେନି'
                        ],
                        food: [
                            'ତେଲିଆ, ମସଲା ଓ ଜଙ୍କ ଖାଦ୍ୟ ବର୍ଜନ',
                            'ଖିଚଡି, ଦଲିଆ, ଡାଲି',
                            'ଉବା କିମ୍ବା ଫିଲ୍ଟର୍ ପାଣି'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଭୂମି ଆମଳା (ଭୂମି ଆମ୍ବଳା)',
                            'ଗୁଡୁଚି ରସ'
                        ],
                        homemade: [
                            'ଅଳ୍ପ ଅଳ୍ପ ଗଣ୍ଡାରସ',
                            'ନଡିଆ ପାଣି'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'କାମଳାରୋଗରେ ବେଡ୍ ରେଷ୍ଟ ଆବଶ୍ୟକ',
                            'ମଦ୍ୟପାନ ଓ ଧୂମ୍ରପାନ ବର୍ଜନ',
                            'ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ବିନା ଔଷଧ ଖାଇବେନି'
                        ],
                        food: [
                            'ପପିତା, ସେଉ, ଦାଳିମ୍ବ',
                            'ସବ୍ଜି ସୁପ୍, ମୁଗ ଡାଲି',
                            'ତେଲିଆ ଓ ପ୍ୟାକେଟ୍ ଖାଦ୍ୟ ବର୍ଜନ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ତ୍ରିଫଳା ଚୁରା ଗୁଣଗୁଣା ପାଣି ସହିତ',
                            'ନିମ-ତୁଳସୀ କାଢା'
                        ],
                        homemade: [
                            'ORS ପିଇବା',
                            'ଲେମ୍ମ-ମଧୁ ପାଣି'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'କାମଳାରୋଗ ବଢିଲେ ହସ୍ପିଟାଲରେ ଯିବା',
                            'ଲିଭର୍ ପରୀକ୍ଷା ନିୟମିତ',
                            'ସୁସ୍ଥ ହେଉ ପର୍ଯ୍ୟନ୍ତ ଭାରୀ ବ୍ୟାୟାମ ବର୍ଜନ'
                        ],
                        food: [
                            'ଖିଚଡି, ଦଲିଆ, ପୋରିଜ୍',
                            'ORS, ସୁପ୍, ରସ',
                            'ତାଜା ଫଳ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଲିଭ-52 (ଡାକ୍ତରଙ୍କ ପରାମର୍ଶରେ)',
                            'ଚ୍ୟବନପ୍ରାଶ'
                        ],
                        homemade: [
                            'ଅଦା-ମଧୁ',
                            'ଜିରା ସହିତ ଛାଚ'
                        ]
                    }
                }
            }
        },
        sat: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱠᱟᱢ ᱵᱟᱝ',
                            'ᱥᱟᱯᱷᱟᱭ ᱦᱚᱛᱚᱡ ᱠᱟᱛᱷᱟᱹᱭ',
                            'ᱨᱮᱡᱟᱨ ᱠᱚ ᱡᱟᱦᱟᱸᱞ ᱵᱟᱝ'
                        ],
                        food: [
                            'ᱚᱞᱤᱭ, ᱢᱟᱥᱟᱞᱟ ᱟᱨ ᱡᱟᱝᱠ ᱯᱷᱚᱴ ᱵᱟᱝ',
                            'ᱠᱷᱤᱪᱤᱫᱤ, ᱫᱟᱞᱤᱭᱟ, ᱫᱟᱞ',
                            'ᱵᱟᱝᱫᱚᱭ ᱟᱨ ᱯᱤᱞᱴᱟᱨ ᱯᱟᱱᱤ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱵᱷᱩᱢᱤ ᱟᱢᱞᱟ',
                            'ᱜᱤᱞᱚᱭ ᱡᱩᱭᱥ'
                        ],
                        homemade: [
                            'ᱜᱟᱱᱱᱮ ᱡᱩᱭᱥ',
                            'ᱠᱚᱠᱩᱱᱴ ᱯᱟᱱᱤ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ᱯᱤᱞᱤᱭᱟ ᱥᱟᱨᱤᱨ ᱵᱮᱰ ᱨᱮᱥᱴ',
                            'ᱟᱞᱠᱚᱞ ᱟᱨ ᱵᱷᱩᱢᱨᱯᱟᱱ ᱵᱟᱝ',
                            'ᱰᱚᱠᱴᱚᱨ ᱡᱟᱦᱟᱸᱞ ᱠᱟᱱᱟ ᱵᱟᱝ'
                        ],
                        food: [
                            'ᱯᱟᱯᱤᱭᱟ, ᱟᱯᱷᱤᱞ, ᱯᱚᱱᱟᱹᱲ',
                            'ᱥᱩᱯᱷ, ᱢᱩᱸᱜ ᱫᱟᱞ',
                            'ᱯᱷᱟᱭᱰ ᱟᱨ ᱯᱟᱠᱮᱴ ᱯᱷᱚᱴ ᱵᱟᱝ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱴᱨᱤᱯᱷᱟᱞᱟ ᱠᱚ ᱛᱟᱞᱤᱭᱟᱹᱭ',
                            'ᱱᱤᱢ-ᱴᱩᱞᱥᱤ ᱠᱟᱛᱷᱚ'
                        ],
                        homemade: [
                            'ORS ᱯᱤᱭᱟᱹᱱ',
                            'ᱞᱮᱢᱚᱱ ᱯᱟᱱᱤ ᱦᱚᱱᱤ ᱛᱮᱱᱟᱭ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ᱯᱤᱞᱤᱭᱟ ᱵᱟᱹᱲᱛᱤᱭ ᱦᱚᱥᱯᱤᱴᱟᱞ ᱡᱷᱚᱜᱽ',
                            'ᱞᱤᱣᱮᱨ ᱟᱹᱜᱤᱛᱤᱭᱟᱭ ᱡᱟᱦᱟᱸᱞ',
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱦᱮᱸᱞ ᱠᱟᱢ ᱵᱟᱝ'
                        ],
                        food: [
                            'ᱥᱚᱯᱷᱴ ᱯᱚᱡᱟᱱ – ᱠᱷᱤᱪᱤᱫᱤ, ᱫᱟᱞᱤᱭᱟ',
                            'ORS, ᱥᱩᱯᱷ, ᱡᱭᱩᱥ',
                            'ᱟᱹᱛᱷᱤᱨ ᱯᱷᱚᱞ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱞᱤᱣ-52 ᱰᱚᱠᱴᱚᱨ ᱥᱟᱞᱟᱭ ᱛᱮᱱᱟᱭ',
                            'ᱪᱭᱣᱟᱱᱯᱨᱟᱥ ᱞᱤᱣᱮᱨ ᱟᱹᱜᱤᱛᱤᱭᱟᱭ'
                        ],
                        homemade: [
                            'ᱜᱤᱝᱡᱨ-ᱦᱚᱱᱤ',
                            'ᱪᱷᱟᱪ ᱡᱤᱨᱟ ᱛᱮᱱᱟᱭ'
                        ]
                    }
                }
            }
        }
    },
    Hypertension: {
        en: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'Avoid strenuous exercise; mild walking is fine',
                            'Maintain proper posture and avoid long periods of sitting',
                            'Monitor blood pressure regularly at home'
                        ],
                        food: [
                            'Reduce salt intake',
                            'Avoid processed and fast food',
                            'Eat fruits, vegetables, and whole grains'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Arjuna bark powder for heart health',
                            'Ashwagandha for stress reduction'
                        ],
                        homemade: [
                            'Drink warm water with lemon in the morning',
                            'Green tea 1–2 times daily'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'Avoid heavy lifting or intense physical exertion',
                            'Practice relaxation techniques like deep breathing or yoga',
                            'Check blood pressure before and after exercise'
                        ],
                        food: [
                            'Limit caffeine and alcohol intake',
                            'Eat small, frequent meals',
                            'Avoid sugary drinks'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Triphala powder with warm water at night',
                            'Garlic in diet for blood pressure control'
                        ],
                        homemade: [
                            'Aloe vera juice in the morning',
                            'Coconut water for hydration'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'Consult doctor regularly and follow prescribed medications',
                            'Avoid stressful situations as much as possible',
                            'Rest adequately and avoid sudden physical exertion'
                        ],
                        food: [
                            'Maintain a low-sodium diet',
                            'Focus on potassium-rich foods like banana, spinach',
                            'Drink plenty of fluids like water, soups, and fresh juices'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Arjuna capsules or decoction (doctor advised)',
                            'Tulsi and ginger tea for circulation'
                        ],
                        homemade: [
                            'Honey and ginger mixture',
                            'Warm water with apple cider vinegar before meals'
                        ]
                    }
                }
            }
        },
        hi: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'भारी व्यायाम से बचें; हल्की सैर ठीक है',
                            'सही मुद्रा रखें और लंबे समय तक बैठने से बचें',
                            'घर पर नियमित रूप से ब्लड प्रेशर चेक करें'
                        ],
                        food: [
                            'नमक का सेवन कम करें',
                            'प्रोसेस्ड और फास्ट फूड से बचें',
                            'फल, सब्ज़ी और साबुत अनाज खाएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'अर्जुन की छाल का चूर्ण हृदय स्वास्थ्य के लिए',
                            'अश्वगंधा तनाव कम करने के लिए'
                        ],
                        homemade: [
                            'सुबह नींबू पानी पिएँ',
                            'ग्रीन टी दिन में 1–2 बार'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'भारी काम या व्यायाम से बचें',
                            'गहरी सांस या योग जैसी विश्राम तकनीक अपनाएँ',
                            'व्यायाम से पहले और बाद में ब्लड प्रेशर चेक करें'
                        ],
                        food: [
                            'कैफीन और शराब सीमित करें',
                            'छोटे, बार-बार भोजन खाएँ',
                            'मीठे पेय से बचें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'त्रिफला चूर्ण गुनगुने पानी के साथ रात में',
                            'रक्तचाप नियंत्रण के लिए लहसुन'
                        ],
                        homemade: [
                            'सुबह एलोवेरा जूस',
                            'नारियल पानी'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'नियमित डॉक्टर से परामर्श लें और दवा का पालन करें',
                            'तनावपूर्ण परिस्थितियों से बचें',
                            'पर्याप्त आराम करें और अचानक व्यायाम न करें'
                        ],
                        food: [
                            'कम-नमक वाला आहार रखें',
                            'केले, पालक जैसे पोटेशियम वाले खाद्य खाएँ',
                            'पानी, सूप और ताज़ा जूस अधिक पिएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'अर्जुन कैप्सूल या काढ़ा (डॉक्टर की सलाह)',
                            'तुलसी और अदरक की चाय'
                        ],
                        homemade: [
                            'शहद और अदरक मिश्रण',
                            'भोजन से पहले सेब का सिरका पानी में मिलाकर पिएँ'
                        ]
                    }
                }
            }
        },
        od: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ଭାରୀ ବ୍ୟାୟାମ ନକରନ୍ତୁ; ହାଲୁକା ହେଲେ ବଞ୍ଚନ୍ତୁ',
                            'ଠିକ୍ ପୋଷ୍ଚର ରଖନ୍ତୁ ଏବଂ ଦୀର୍ଘ ସମୟ ବସିବାରୁ ବଞ୍ଚନ୍ତୁ',
                            'ଘରେ ରକ୍ତଚାପ ନିୟମିତ ମାପନ କରନ୍ତୁ'
                        ],
                        food: [
                            'ଲୁଣ ସୀମିତ କରନ୍ତୁ',
                            'ପ୍ରୋସେସ୍ ଓ ଫାଷ୍ଟ ଫୁଡ୍ ଖାଇବାରୁ ବଞ୍ଚନ୍ତୁ',
                            'ଫଳ, ସବ୍ଜି ଏବଂ ସାବୁତ ଅନାଜ ଖାନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଅର୍ଜୁନ ବର୍କ ପାଉଡର୍ ହୃଦୟ ପାଇଁ',
                            'ଅଶ୍ୱଗନ୍ଧା ତଣାବ କମାଇବା ପାଇଁ'
                        ],
                        homemade: [
                            'ସକାଳେ ଗରମ ପାଣି ସହିତ ଲେମନ୍',
                            'ଗ୍ରୀନ୍ ଟି 1–2ଥର ଦିନ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ଭାରୀ କାମ କିମ୍ବା ବ୍ୟାୟାମ ନକରନ୍ତୁ',
                            'ଗଭୀର ସ୍ୱାସ୍-ଯୋଗା ବ୍ୟାୟାମ କରନ୍ତୁ',
                            'ବ୍ୟାୟାମ ପୂର୍ବରୁ ଏବଂ ପରେ ରକ୍ତଚାପ ମାପନ କରନ୍ତୁ'
                        ],
                        food: [
                            'କ୍ୟାଫିନ୍ ଏବଂ ମଦ୍ୟପାନ ସୀମିତ',
                            'ଛୋଟ ଖାଦ୍ୟ ବର୍ତ୍ତମାନ',
                            'ମିଠା ପାନୀୟ ବଞ୍ଚନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ତ୍ରିଫଳା ପାଉଡର୍ ଗୁଣଗୁଣା ପାଣି ସହିତ ରାତିରେ',
                            'ରକ୍ତଚାପ ପାଇଁ ରସୁଣ'
                        ],
                        homemade: [
                            'ସକାଳେ ଏଲୋଭେରା ରସ',
                            'ନଡିଆ ପାଣି'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ଡାକ୍ତରଙ୍କ ସହ ନିୟମିତ ପରାମର୍ଶ ନିଅନ୍ତୁ ଏବଂ ଔଷଧ ନିଯମ ପାଳନ କରନ୍ତୁ',
                            'ତଣାବ ସହିତ ପରିସ୍ଥିତିରୁ ବଞ୍ଚନ୍ତୁ',
                            'ଅପର୍ଯ୍ୟାପ୍ତ ବିଶ୍ରାମ ଓ ହଠାତ୍ ବ୍ୟାୟାମ ନକରନ୍ତୁ'
                        ],
                        food: [
                            'ନିମ୍ନ-ଲୁଣ ଆହାର ରଖନ୍ତୁ',
                            'କେଲା, ପାଳକ ଭଳି ପୋଟାସିୟମ୍ ଯୁକ୍ତ ଖାଦ୍ୟ',
                            'ପାଣି, ସୁପ୍, ତାଜା ରସ ବେଶି ପିଆନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଅର୍ଜୁନ୍ କ୍ୟାପ୍ସୁଲ୍ କିମ୍ବା କାଢା (ଡାକ୍ତର ପରାମର୍ଶ)',
                            'ତୁଳସୀ ଏବଂ ଅଦା ଚା'
                        ],
                        homemade: [
                            'ଶହଦ ଏବଂ ଅଦା ମିଶ୍ରଣ',
                            'ଖାଦ୍ୟ ପୂର୍ବରୁ ସେବ ଇନ୍ସିଡର୍ ଭିନିଆଳ ଜଳ'
                        ]
                    }
                }
            }
        },
        sat: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱠᱟᱢ ᱵᱟᱝ ᱦᱟᱪᱟᱭ',
                            'ᱠᱷᱤᱪᱤᱭ ᱞᱮᱱᱟ ᱟᱨ ᱠᱚᱯᱚᱫ ᱵᱟᱝ',
                            'ᱟᱹᱨ ᱫᱚᱨᱴ ᱫᱟᱦᱟᱹᱞ ᱵᱟᱝ'
                        ],
                        food: [
                            'ᱞᱩᱱ ᱠᱮᱨᱟᱢ ᱛᱮᱱᱟᱭ',
                            'ᱯᱨᱚᱥᱮᱱ ᱟᱨ ᱯᱟᱥᱛ ᱯᱷᱚᱴ ᱵᱟᱝ',
                            'ᱯᱷᱚᱞ ᱯᱟᱱᱤ, ᱥᱟᱨᱯᱤᱞ ᱟᱨ ᱵᱟᱹᱲᱟ ᱠᱟᱹᱢ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱟᱨᱡᱩᱱ ᱵᱟᱨᱠ ᱠᱚᱯᱚᱫ',
                            'ᱟᱥᱸᱣᱜᱟᱱᱫᱟ'
                        ],
                        homemade: [
                            'ᱥᱚᱨᱩᱫ ᱯᱟᱱᱤ ᱠᱚ ᱞᱮᱢᱚᱱ',
                            'ᱜᱨᱤᱱ ᱛᱤ 1–2 ᱵᱮᱞᱮ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱦᱚᱪᱟᱭ ᱵᱟᱝ',
                            'ᱛᱮᱯᱮ ᱨᱮᱥᱴ ᱠᱚ ᱯᱮᱨᱥᱤ ᱵᱟᱝ',
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱩᱛᱟᱹᱱ ᱫᱮᱭ ᱡᱟᱦᱟᱹᱞ ᱵᱟᱝ'
                        ],
                        food: [
                            'ᱠᱟᱹᱲᱤᱛ ᱯᱷᱚᱞ, ᱟᱯᱷᱤᱞ, ᱯᱚᱱᱟᱹᱲ',
                            'ᱥᱩᱯᱷ ᱟᱨ ᱢᱩᱸᱜ ᱫᱟᱞ',
                            'ᱥᱤᱨᱮᱱ ᱵᱟᱝ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱴᱨᱤᱯᱷᱟᱞᱟ ᱠᱚ ᱛᱟᱞᱤᱭᱟᱹᱭ',
                            'ᱜᱤᱨᱞ ᱠᱚᱯᱚᱫ'
                        ],
                        homemade: [
                            'ᱏᱞᱚᱣᱮᱨᱟ ᱨᱮᱥᱴ',
                            'ᱠᱚᱠᱩᱱᱴ ᱯᱟᱱᱤ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ᱰᱚᱠᱴᱚᱨ ᱠᱚ ᱛᱮᱱᱟᱭ ᱞᱮᱱᱟ ᱟᱹᱨ ᱦᱮᱸᱞ ᱠᱚᱯᱚᱫ',
                            'ᱛᱮᱯᱮ ᱨᱮᱥᱴ ᱠᱚ ᱩᱞᱟ ᱵᱟᱝ',
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱦᱮᱸᱞ ᱠᱚᱯᱚᱫ'
                        ],
                        food: [
                            'ᱞᱩᱱ ᱠᱮᱨᱟᱢ ᱛᱮᱱᱟᱭ',
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱠᱟᱹᱢᱤ ᱟᱹᱱ ᱯᱟᱱᱤ ᱠᱚᱯᱚᱫ',
                            'ᱵᱮᱥᱤ ᱯᱷᱚᱞ ᱯᱷᱚᱡᱟᱱ ᱠᱟᱹᱢᱤ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱟᱨᱡᱩᱱ ᱠᱟᱹᱫᱟᱨ ᱠᱚ ᱯᱷᱚᱡᱟᱱ',
                            'ᱛᱩᱞᱥᱤ ᱟᱨ ᱜᱤᱨᱞ ᱠᱚᱯᱚᱫ'
                        ],
                        homemade: [
                            'ᱥᱟᱦᱮᱫ ᱟᱨ ᱜᱤᱨᱞ ᱮᱛᱮᱭᱟᱹᱱ',
                            'ᱵᱮᱲᱟᱹᱱ ᱠᱚ ᱏᱞᱚᱯᱮᱭᱟᱹᱱ ᱯᱟᱱᱤ'
                        ]
                    }
                }
            }
        }
    },
    Migraine: {
        en: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'Avoid exposure to bright lights and loud noise',
                            'Get adequate sleep',
                            'Maintain good posture and avoid sudden movements'
                        ],
                        food: [
                            'Avoid caffeine and alcohol',
                            'Skip processed or junk food',
                            'Eat small, frequent, and balanced meals'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Brahmi (Bacopa monnieri) for brain health',
                            'Ashwagandha to reduce stress'
                        ],
                        homemade: [
                            'Peppermint oil on temples',
                            'Ginger tea to relieve headache'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'Rest in a dark and quiet room during attacks',
                            'Avoid heavy physical activity',
                            'Monitor triggers such as stress or certain foods'
                        ],
                        food: [
                            'Avoid chocolate, cheese, and processed meats',
                            'Drink plenty of water',
                            'Include magnesium-rich foods like spinach and nuts'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Shankhapushpi decoction for headache relief',
                            'Triphala at night for detox'
                        ],
                        homemade: [
                            'Cold compress on forehead',
                            'Warm herbal teas like chamomile'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'Consult a doctor for preventive medications',
                            'Avoid stress and maintain regular sleep patterns',
                            'Avoid bright screens and strong odors'
                        ],
                        food: [
                            'Follow a migraine-friendly diet',
                            'Avoid skipping meals',
                            'Increase intake of fruits and vegetables'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Medicated oils for head massage (Bala taila)',
                            'Brahmi capsules or powder (doctor advised)'
                        ],
                        homemade: [
                            'Acupressure or gentle massage on temples and neck',
                            'Warm water with lemon and honey'
                        ]
                    }
                }
            }
        },
        hi: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'तेज रोशनी और तेज़ आवाज़ से बचें',
                            'पर्याप्त नींद लें',
                            'सही मुद्रा रखें और अचानक हिलने-डुलने से बचें'
                        ],
                        food: [
                            'कैफीन और शराब से बचें',
                            'प्रोसेस्ड या जंक फूड न खाएँ',
                            'छोटे, बार-बार और संतुलित भोजन खाएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ब्राह्मी मस्तिष्क स्वास्थ्य के लिए',
                            'अश्वगंधा तनाव कम करने के लिए'
                        ],
                        homemade: [
                            'सिर पर पुदीना तेल लगाएँ',
                            'अदरक की चाय सिरदर्द में राहत देती है'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'दौरे के दौरान अंधेरे और शांत कमरे में विश्राम करें',
                            'भारी व्यायाम से बचें',
                            'तनाव या कुछ खाद्य पदार्थ जैसे ट्रिगर्स पर ध्यान दें'
                        ],
                        food: [
                            'चॉकलेट, पनीर और प्रोसेस्ड मीट से बचें',
                            'काफी पानी पिएँ',
                            'पालक और मेवे जैसे मैग्नीशियम युक्त भोजन लें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'शंखपुष्पी का काढ़ा सिरदर्द राहत के लिए',
                            'रात में त्रिफला डिटॉक्स के लिए'
                        ],
                        homemade: [
                            'माथे पर ठंडी पट्टी लगाएँ',
                            'कैमोमाइल जैसी गर्म हर्बल चाय'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'डॉक्टर से रोकथाम की दवा परामर्श लें',
                            'तनाव से बचें और नियमित नींद लें',
                            'तेज स्क्रीन और मजबूत गंध से बचें'
                        ],
                        food: [
                            'माइग्रेन-फ्रेंडली आहार अपनाएँ',
                            'भोजन छोड़ें नहीं',
                            'फल और सब्ज़ियों का सेवन बढ़ाएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'सिर की मालिश के लिए औषधीय तेल (बला तेल)',
                            'ब्राह्मी कैप्सूल या पाउडर (डॉक्टर परामर्श)'
                        ],
                        homemade: [
                            'सिर और गर्दन पर अक्यूप्रेशर या हल्की मालिश',
                            'गर्म पानी में नींबू और शहद'
                        ]
                    }
                }
            }
        },
        od: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ତୀବ୍ର ପ୍ରକାଶ ଓ ଶବ୍ଦରୁ ବଞ୍ଚନ୍ତୁ',
                            'ଯଥେଷ୍ଟ ଘୁମନ୍ତୁ',
                            'ଠିକ୍ ପୋଷ୍ଚର ରଖନ୍ତୁ ଏବଂ ହଠାତ ଚଳନ ନକରନ୍ତୁ'
                        ],
                        food: [
                            'କ୍ୟାଫିନ୍ ଓ ମଦ୍ୟପାନ ନକରନ୍ତୁ',
                            'ପ୍ରୋସେସ୍ ଓ ଜଙ୍କ ଖାଦ୍ୟ ନଖାନ୍ତୁ',
                            'ଛୋଟ, ବାରମ୍ବାର ଏବଂ ସନ୍ତୁଳିତ ଖାଦ୍ୟ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ବ୍ରାହ୍ମୀ ମସ୍ତିଷ୍କ ସ୍ୱାସ୍ଥ୍ୟ ପାଇଁ',
                            'ଅଶ୍ୱଗନ୍ଧା ଚିନ୍ତା କମାଇବା ପାଇଁ'
                        ],
                        homemade: [
                            'ମାଥାରେ ପୁଦୀନା ତେଲ ଲଗାନ୍ତୁ',
                            'ଅଦା ଚା ମଥାବେଥା ହ୍ରାସ ପାଇଁ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ଆକ୍ରମଣ ସମୟରେ ଅନ୍ଧାର ଓ ଶାନ୍ତ କକ୍ଷରେ ବିଶ୍ରାମ କରନ୍ତୁ',
                            'ଭାରୀ ବ୍ୟାୟାମ ନକରନ୍ତୁ',
                            'ଟ୍ରିଗର୍ ମାନେ ସତର୍କ ରୁହନ୍ତୁ'
                        ],
                        food: [
                            'ଚକଲେଟ୍, ପନୀର, ପ୍ରୋସେସ୍ ମିଟ୍ ବଞ୍ଚନ୍ତୁ',
                            'ଯଥେଷ୍ଟ ପାଣି ପିଆନ୍ତୁ',
                            'ପାଳକ ଓ ମେୱା ଖାଦ୍ୟ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଶଂଖପୁଷ୍ପୀ କାଢା',
                            'ତ୍ରିଫଳା ରାତିରେ'
                        ],
                        homemade: [
                            'ମାଥାରେ ଥଣ୍ଡା ପ୍ୟାକ୍',
                            'ତାପମାନିୟ ହର୍ବଲ୍ ଚା'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ଡାକ୍ତରଙ୍କ ସହ ରୋକଥାମ ଔଷଧ ପାଇଁ ପରାମର୍ଶ',
                            'ତଣାବ ରହିବାରୁ ବଞ୍ଚନ୍ତୁ ଏବଂ ସାମୟିକ ଘୁମ ରଖନ୍ତୁ',
                            'ତୀବ୍ର ପ୍ରକାଶ ଓ ଗନ୍ଧ ରୁ ବଞ୍ଚନ୍ତୁ'
                        ],
                        food: [
                            'ମାଇଗ୍ରେନ୍-ଫ୍ରେଣ୍ଡଲି ଆହାର',
                            'ଖାଦ୍ୟ ଛାଡ଼ିବେନି',
                            'ଫଳ ଓ ସବୁଜ ସବ୍ଜି ବଢ଼ାନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ମାଥା ମାଲିଶ ପାଇଁ ଔଷଧୀୟ ତେଲ (ବଳ ତେଲ)',
                            'ବ୍ରାହ୍ମୀ କ୍ୟାପ୍ସୁଲ୍ କିମ୍ବା ପାଉଡର୍ (ଡାକ୍ତର ପରାମର୍ଶ)'
                        ],
                        homemade: [
                            'ମାଥା ଓ ଗର୍ଦ୍ଧନ ମାଲିଶ କିମ୍ବା ଏକ୍ୟୁପ୍ରେସର',
                            'ତାପମାନିୟ ଜଳ ସହିତ ଲେମନ୍ ଏବଂ ମଧୁ'
                        ]
                    }
                }
            }
        },
        sat: {
            stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ᱵᱟᱹᱲᱛᱤᱭ ᱠᱟᱹᱢᱤ ᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱯᱟᱱᱤ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱵᱟᱹᱲᱛᱤᱭ ᱠᱮᱨᱟᱢ',
                        'ᱛᱮᱞᱟ ᱯᱟᱱᱤ ᱠᱚᱯᱚᱫ ᱮᱞᱟᱢ ᱯᱟᱱᱤ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱯᱮᱱᱤᱭ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱛᱮᱱᱟᱭ',
                        'ᱛᱮᱞᱟ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ ᱮᱛᱮᱭᱟᱹᱱ',
                        'ᱯᱟᱱᱤ ᱠᱚᱯᱚᱫ ᱵᱟᱹᱲᱛᱤᱭ ᱠᱮᱨᱟᱢ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱟᱨᱡᱩᱱ ᱠᱚ ᱯᱷᱚᱡᱟᱱ',
                        'ᱜᱤᱨᱞ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱢᱤᱨᱩ ᱠᱚᱯᱚᱫ ᱦᱮᱭᱟᱹᱱ',
                        'ᱦᱟᱞᱤᱠᱟ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ᱯᱮᱱᱤᱭ ᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ ᱠᱮᱨᱟᱢ',
                        'ᱵᱟᱹᱲᱛᱤᱭ ᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ',
                        'ᱠᱚᱯᱚᱫ ᱨᱮ ᱮᱛᱮᱭᱟᱹᱱ ᱠᱮᱨᱟᱢ'
                    ],
                    food: [
                        'ᱯᱟᱹᱱᱤ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ ᱵ',
                        'ᱫᱟᱹᱨ ᱠᱚᱯᱚᱫ',
                        'ᱯᱟᱹᱱᱤ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱛᱮᱱᱟᱭ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱜᱤᱨᱞ ᱯᱤᱱᱤᱭ ᱠᱚᱯᱚᱫ',
                        'ᱟᱨᱡᱩᱱ ᱠᱚ ᱯᱷᱚᱡᱟᱱ'
                    ],
                    homemade: [
                        'ᱦᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱦᱮᱭᱟᱹᱱ',
                        'ᱦᱟᱞᱤᱠᱟ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ᱠᱚᱯᱚᱫ ᱮᱛᱮᱭᱟᱹᱱ ᱠᱮᱨᱟᱢ',
                        'ᱵᱟᱹᱲᱛᱤᱭ ᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ'
                    ],
                    food: [
                        'ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱛᱮᱱᱟᱭ',
                        'ᱯᱟᱹᱱᱤ ᱠᱚᱯᱚᱫ',
                        'ᱦᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱜᱤᱨᱞ ᱯᱤᱱᱤᱭ ᱠᱚᱯᱚᱫ',
                        'ᱟᱨᱡᱩᱱ ᱠᱚ ᱯᱷᱚᱡᱟᱱ'
                    ],
                    homemade: [
                        'ᱦᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱦᱮᱭᱟᱹᱱ',
                        'ᱦᱟᱞᱤᱠᱟ ᱠᱚᱯᱚᱫ'
                    ]
                }
            }
        }
        }
    },
    Asthma: {
        en: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'Avoid strenuous exercise; mild walking is fine',
                            'Avoid exposure to smoke and allergens',
                            'Monitor breathing and peak flow regularly'
                        ],
                        food: [
                            'Avoid cold drinks and fried foods',
                            'Maintain a balanced diet with fruits and vegetables',
                            'Stay hydrated'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Tulsi leaves and ginger decoction',
                            'Sitopaladi churna as advised by doctor'
                        ],
                        homemade: [
                            'Steam inhalation with eucalyptus oil',
                            'Warm water with honey and ginger'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'Avoid dusty and polluted areas',
                            'Use inhalers as prescribed',
                            'Rest when experiencing shortness of breath'
                        ],
                        food: [
                            'Avoid processed and junk food',
                            'Reduce dairy if it triggers symptoms',
                            'Include vitamin C-rich foods'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Vasa (Malabar nut) decoction',
                            'Dashamoola decoction as prescribed'
                        ],
                        homemade: [
                            'Warm saline gargle to clear airways',
                            'Honey and turmeric mixture'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'Consult doctor regularly for preventive medications',
                            'Avoid triggers like pollen, smoke, and strong odors',
                            'Use emergency inhalers promptly if symptoms worsen'
                        ],
                        food: [
                            'Follow a healthy, anti-inflammatory diet',
                            'Avoid skipping meals',
                            'Consume antioxidant-rich fruits and vegetables'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Sitopaladi churna or Vasa powder as advised',
                            'Bala taila for gentle chest massage'
                        ],
                        homemade: [
                            'Steam inhalation with herbal oils',
                            'Warm water with honey and ginger several times a day'
                        ]
                    }
                }
            }
        },
        hi: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'भारी व्यायाम से बचें; हल्की सैर ठीक है',
                            'धुआँ और एलर्जन से बचें',
                            'सांस और पीक फ्लो नियमित रूप से मॉनिटर करें'
                        ],
                        food: [
                            'ठंडे पेय और तला हुआ भोजन न लें',
                            'फल और सब्ज़ियों के साथ संतुलित आहार लें',
                            'पर्याप्त मात्रा में पानी पिएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'तुलसी और अदरक का काढ़ा',
                            'सितोपलादि चूर्ण डॉक्टर की सलाह अनुसार'
                        ],
                        homemade: [
                            'यूकेलिप्टस तेल के साथ भाप लेना',
                            'गर्म पानी में शहद और अदरक'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'धूल और प्रदूषित जगह से बचें',
                            'इन्हेलर का प्रयोग डॉक्टर की सलाह अनुसार करें',
                            'साँस लेने में तकलीफ होने पर आराम करें'
                        ],
                        food: [
                            'प्रोसेस्ड और जंक फूड से बचें',
                            'डेयरी कम करें अगर लक्षण बढ़ता है',
                            'विटामिन C वाले खाद्य शामिल करें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'वासा (मलाबार नट) का काढ़ा',
                            'दशमूल का काढ़ा डॉक्टर की सलाह अनुसार'
                        ],
                        homemade: [
                            'सालाइन गरारे से वायुमार्ग साफ़ करें',
                            'शहद और हल्दी का मिश्रण'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'नियमित डॉक्टर से परामर्श लें और रोकथाम की दवा लें',
                            'पोलन, धुआँ और तेज़ गंध जैसी ट्रिगर चीज़ों से बचें',
                            'लक्षण बढ़ने पर तुरंत इमरजेंसी इन्हेलर का प्रयोग करें'
                        ],
                        food: [
                            'स्वस्थ और सूजन कम करने वाला आहार अपनाएँ',
                            'भोजन छोड़ें नहीं',
                            'एंटीऑक्सिडेंट से भरपूर फल और सब्ज़ियाँ खाएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'सितोपलादि चूर्ण या वासा पाउडर (डॉक्टर सलाह अनुसार)',
                            'छाती पर हल्की मालिश के लिए बला तेल'
                        ],
                        homemade: [
                            'हर्बल तेल के साथ भाप लेना',
                            'दिन में कई बार गर्म पानी में शहद और अदरक'
                        ]
                    }
                }
            }
        },
        od: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ଭାରୀ ବ୍ୟାୟାମ ନକରନ୍ତୁ; ହାଲୁକା ହେଲେ ବଞ୍ଚନ୍ତୁ',
                            'ଧୁଆଁ ଏବଂ ଏଲର୍ଜେନ୍‌ରୁ ବଞ୍ଚନ୍ତୁ',
                            'ଶ୍ୱାସ ଏବଂ ପିକ୍ ଫ୍ଲୋ ନିୟମିତ ମାପନ କରନ୍ତୁ'
                        ],
                        food: [
                            'ଥଣ୍ଡା ପାଣି ଓ ତଳା ଖାଦ୍ୟ ନଖାନ୍ତୁ',
                            'ଫଳ ଓ ସବୁଜ ସବ୍ଜି ସହିତ ସନ୍ତୁଳିତ ଆହାର',
                            'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଆନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ତୁଳସୀ ଓ ଅଦା କାଢା',
                            'ସିତୋପଲାଦି ଚୁର୍ଣ୍ଣ (ଡାକ୍ତର ପରାମର୍ଶ)'
                        ],
                        homemade: [
                            'ୟୁକାଲିପ୍ଟସ ତେଲ ସହିତ ବାପି',
                            'ଗରମ ପାଣି ସହିତ ମଧୁ ଓ ଅଦା'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ଧୁଳି ଏବଂ ପ୍ରଦୂଷିତ ସ୍ଥାନ ରୁ ବଞ୍ଚନ୍ତୁ',
                            'ଡାକ୍ତରଙ୍କ ପରାମର୍ଶ ଅନୁସାରେ ଇନହେଲର୍ ବ୍ୟବହାର କରନ୍ତୁ',
                            'ଶ୍ୱାସ କଷ୍ଟ ହେଲେ ବିଶ୍ରାମ କରନ୍ତୁ'
                        ],
                        food: [
                            'ପ୍ରୋସେସ୍ ଓ ଜଙ୍କ ଖାଦ୍ୟ ନଖାନ୍ତୁ',
                            'ଲକ୍ଷଣ ବୃଦ୍ଧି ପାଇଁ ଡେୟରି କମ୍',
                            'ଭିଟାମିନ C ଧାରାଲୁ ଖାଦ୍ୟ ସମ୍ମିଳିତ କରନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ବାସା କାଢା',
                            'ଦଶମୂଳ କାଢା (ଡାକ୍ତର ପରାମର୍ଶ)'
                        ],
                        homemade: [
                            'ଶ୍ୱାସମାର୍ଗ ସଫା କରିବା ପାଇଁ ଲୁଣିଆ ଗରାର୍',
                            'ମଧୁ ଓ ହଳଦୀ ମିଶ୍ରଣ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ନିୟମିତ ଡାକ୍ତର ପରାମର୍ଶ ନିଅନ୍ତୁ ଏବଂ ରୋକଥାମ ଔଷଧ ନିଯମ କରନ୍ତୁ',
                            'ପଲେନ, ଧୁଆଁ ଏବଂ ଶକ୍ତିଶାଳୀ ଗନ୍ଧରୁ ବଞ୍ଚନ୍ତୁ',
                            'ଲକ୍ଷଣ ବୃଦ୍ଧି ହେଲେ ଇମର୍ଜେନ୍ସି ଇନହେଲର୍ ବ୍ୟବହାର କରନ୍ତୁ'
                        ],
                        food: [
                            'ସ୍ୱାସ୍ଥ୍ୟକର, ସୁଜନ କମାଇବା ଆହାର',
                            'ଖାଦ୍ୟ ଛାଡ଼ନ୍ତୁ ନାହିଁ',
                            'ଫଳ ଓ ସବୁଜ ସବ୍ଜି ଅଧିକ ପିଆନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ସିତୋପଲାଦି ଚୁର୍ଣ୍ଣ କିମ୍ବା ବାସା ପାଉଡର୍ (ଡାକ୍ତର ପରାମର୍ଶ)',
                            'ଛାତିରେ ହାଲୁକା ମାଲିଶ ପାଇଁ ବଳା ତେଲ'
                        ],
                        homemade: [
                            'ହର୍ବଲ୍ ତେଲ ସହିତ ବାପି',
                            'ଦିନେ ଅନେକଥର ଗରମ ପାଣି ସହିତ ମଧୁ ଓ ଅଦା'
                        ]
                    }
                }
            }
        },
        sat: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ᱟᱹᱱ ᱨᱮ ᱡᱤᱡ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱨᱮ ᱜᱮᱨᱟᱢ',
                        'ᱯᱤᱨᱤ ᱫᱤᱱ ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱠᱚᱯᱚᱫ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ ᱟᱹᱱ',
                        'ᱯᱤᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: ['ᱦᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ'],
                    homemade: ['ᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱦᱮᱭᱟᱹᱱ']
                }
            },
            stage2: {
                constraints: {
                    physical: ['ᱟᱹᱱ ᱨᱮ ᱜᱞᱩᱠᱚᱡ ᱠᱚᱯᱚᱫ'],
                    food: ['ᱠᱚᱯᱚᱫ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ']
                },
                remedies: {
                    ayurvedic: ['ᱦᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ'],
                    homemade: ['ᱟᱹᱱ ᱨᱮᱛ ᱠᱚᱯᱚᱫ']
                }
            },
            stage3: {
                constraints: {
                    physical: ['ᱟᱹᱱ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ ᱮᱛᱮᱭᱟᱹᱱ'],
                    food: ['ᱦᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ']
                },
                remedies: {
                    ayurvedic: ['ᱦᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ'],
                    homemade: ['ᱟᱹᱱ ᱡᱤᱡ ᱠᱚᱯᱚᱫ']
                }
            }
        }
        }
    },
    Arthritis: {
        en: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'Avoid prolonged sitting – take breaks every 30 minutes',
                            'No intense exercise without medical supervision',
                            'Gentle stretching daily'
                        ],
                        food: [
                            'Limit red meat and processed foods',
                            'Include more fruits and vegetables',
                            'Reduce sugar intake'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Ashwagandha powder with warm milk',
                            'Turmeric paste with honey'
                        ],
                        homemade: [
                            'Warm compress on affected joints',
                            'Gentle massage with sesame oil'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'Avoid heavy lifting',
                            'Take breaks during physical activity',
                            'Perform low-impact exercises like swimming or yoga'
                        ],
                        food: [
                            'Reduce salt intake',
                            'Avoid fried foods',
                            'Eat smaller, frequent meals'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Ginger tea twice daily',
                            'Fenugreek seeds soaked overnight'
                        ],
                        homemade: [
                            'Epsom salt bath for joints',
                            'Warm oil massage'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'Limit physical activity to gentle movements',
                            'Use assistive devices if necessary',
                            'Avoid any exercise that causes pain'
                        ],
                        food: [
                            'Focus on anti-inflammatory foods like turmeric and ginger',
                            'Avoid processed and junk foods',
                            'Stay hydrated'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Herbal decoction for joint pain',
                            'Turmeric and ginger paste'
                        ],
                        homemade: [
                            'Warm compresses multiple times daily',
                            'Gentle stretching under supervision'
                        ]
                    }
                }
            }
        },
        hi: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'लंबे समय तक बैठने से बचें - हर 30 मिनट में ब्रेक लें',
                            'बिना डॉक्टर की सलाह के भारी व्यायाम न करें',
                            'हर दिन हल्की स्ट्रेचिंग करें'
                        ],
                        food: [
                            'लाल मांस और प्रोसेस्ड फूड कम करें',
                            'फल और सब्जियां अधिक खाएं',
                            'चीनी का सेवन कम करें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'अश्वगंधा पाउडर गर्म दूध के साथ',
                            'हल्दी का पेस्ट शहद के साथ'
                        ],
                        homemade: [
                            'प्रभावित जोड़ पर गर्म सेक',
                            'तिल के तेल से हल्का मसाज'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'भारी वजन उठाने से बचें',
                            'व्यायाम के दौरान ब्रेक लें',
                            'स्विमिंग या योग जैसी हल्की एक्सरसाइज करें'
                        ],
                        food: [
                            'नमक का सेवन कम करें',
                            'तले हुए भोजन से बचें',
                            'छोटे, बार-बार भोजन करें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'दिन में दो बार अदरक की चाय',
                            'रात भर भिगोई मेथी के बीज'
                        ],
                        homemade: [
                            'जोड़ों के लिए एप्सम सॉल्ट स्नान',
                            'गर्म तेल से हल्का मसाज'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'सिर्फ हल्की गतिविधियाँ करें',
                            'जरूरत पड़ने पर सहायक उपकरण का उपयोग करें',
                            'कोई भी व्यायाम न करें जिससे दर्द हो'
                        ],
                        food: [
                            'हल्दी और अदरक जैसी सूजन घटाने वाली चीजें खाएं',
                            'प्रोसेस्ड और जंक फूड से बचें',
                            'पर्याप्त पानी पिएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'जोड़ों के दर्द के लिए हर्बल डिकॉक्सन',
                            'हल्दी और अदरक का पेस्ट'
                        ],
                        homemade: [
                            'दिन में कई बार गर्म सेक',
                            'सुपरवाइज्ड हल्की स्ट्रेचिंग'
                        ]
                    }
                }
            }
        },
        od: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ଦୀର୍ଘ ସମୟ ବସିବାରୁ ବଞ୍ଚନ୍ତୁ - ପ୍ରତି 30 ମିନିଟରେ ବ୍ରେକ୍ ନିଅନ୍ତୁ',
                            'ଚିକିତ୍ସା ସହିତ ଭାରୀ ବ୍ୟାୟାମ ନକରନ୍ତୁ',
                            'ଦୈନନ୍ଦିନ ହାଲୁକା ସ୍ଟ୍ରେଚ୍ କରନ୍ତୁ'
                        ],
                        food: [
                            'ଲାଲ ମାଂସ ଏବଂ ପ୍ରୋସେସ୍ ଖାଦ୍ୟ କମ କରନ୍ତୁ',
                            'ଫଳ ଏବଂ ସବୁଜ ସାଗ ଖାଆନ୍ତୁ',
                            'ଚିନି କମ ଖାଆନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଓଷଧି ଦୁଧ ସହିତ ଅଶ୍ୱଗନ୍ଧା ପାଉଡର୍',
                            'ହଳଦୀ ପେଷ୍ଟ ସହିତ ମଧୁ'
                        ],
                        homemade: [
                            'ପ୍ରଭାବିତ ସନ୍ଧି ଉପରେ ଗରମ ସେକ୍',
                            'ତିଳ ତେଲରେ ହାଲୁକା ମସାଜ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ଭାରୀ ଉଠାଇବାରୁ ବଞ୍ଚନ୍ତୁ',
                            'ଶାରୀରିକ କ୍ରିୟା ସମୟରେ ବିରାମ ନିଅନ୍ତୁ',
                            'ହାଲୁକା ଅଭ୍ୟାସ ଯଥା ସ୍ୱିମିଂ କିମ୍ବା ଯୋଗ'
                        ],
                        food: [
                            'ଲୁଣ କମ କରନ୍ତୁ',
                            'ତଳାଯାଇଥିବା ଖାଦ୍ୟ ଖାଇବାରୁ ବଞ୍ଚନ୍ତୁ',
                            'ଛୋଟ, ବାରମ୍ବାର ଭୋଜନ କରନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଦିନେ ଦୁଇଥର ଅଦା ଚା',
                            'ରାତି ଭିଜାଇଥିବା ମେଥି ଦାଣା'
                        ],
                        homemade: [
                            'ସନ୍ଧି ପାଇଁ ଏପସମ୍ ସଲ୍ଟ ବାଥ୍',
                            'ଗରମ ତେଲରେ ହାଲୁକା ମସାଜ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'କେବଳ ହାଲୁକା ଅଭ୍ୟାସ କରନ୍ତୁ',
                            'ଆବଶ୍ୟକତା ଥିଲେ ସହାୟକ ଉପକରଣ ବ୍ୟବହାର କରନ୍ତୁ',
                            'ବେଥା ସৃষ্টି କରୁଥିବା ଅଭ୍ୟାସ କରନ୍ତୁନାହିଁ'
                        ],
                        food: [
                            'ହଳଦୀ ଏବଂ ଅଦା ଭଳି ସୂଜନ କମାଉଥିବା ଖାଦ୍ୟ ଖାଆନ୍ତୁ',
                            'ପ୍ରୋସେସ୍ ଏବଂ ଜଙ୍କ ଫୁଡ୍ ଖାଇବାରୁ ବଞ୍ଚନ୍ତୁ',
                            'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଉନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ସନ୍ଧି ପୀଡା ପାଇଁ ହର୍ବାଲ୍ ଡିକୋକସନ୍',
                            'ହଳଦୀ ଏବଂ ଅଦା ପେଷ୍ଟ'
                        ],
                        homemade: [
                            'ଦିନରେ ଅନେକ ସମୟ ଗରମ ସେକ୍',
                            'ସୁପରଭାଇଜ୍ ହାଲୁକା ସ୍ଟ୍ରେଚ୍'
                        ]
                    }
                }
            }
        },
        sat: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱠᱟᱹᱢᱤ ᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱯᱟᱱᱤ ᱠᱚᱯᱚᱫ',
                            'ᱠᱮᱨᱟᱢ ᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱵᱟᱹᱲᱛᱤᱭ ᱠᱮᱨᱟᱢ',
                            'ᱛᱮᱞᱟ ᱯᱟᱱᱤ ᱠᱚᱯᱚᱫ ᱮᱞᱟᱢ ᱯᱟᱱᱤ ᱠᱚᱯᱚᱫ'
                        ],
                        food: [
                            'ᱯᱮᱱᱤᱭ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱛᱮᱱᱟᱭ',
                            'ᱛᱮᱞᱟ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ ᱮᱛᱮᱭᱟᱹᱱ',
                            'ᱯᱟᱱᱤ ᱠᱚᱯᱚᱫ ᱵᱟᱹᱲᱛᱤᱭ ᱠᱮᱨᱟᱢ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱟᱨᱡᱩᱱ ᱠᱚ ᱯᱷᱚᱡᱟᱱ',
                            'ᱜᱤᱨᱞ ᱠᱚᱯᱚᱫ'
                        ],
                        homemade: [
                            'ᱢᱤᱨᱩ ᱠᱚᱯᱚᱫ ᱦᱮᱭᱟᱹᱱ',
                            'ᱦᱟᱞᱤᱠᱟ ᱠᱚᱯᱚᱫ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ᱯᱮᱱᱤᱭ ᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ ᱠᱮᱨᱟᱢ',
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ',
                            'ᱠᱚᱯᱚᱫ ᱨᱮ ᱮᱛᱮᱭᱟᱹᱱ ᱠᱮᱨᱟᱢ'
                        ],
                        food: [
                            'ᱯᱟᱹᱱᱤ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ ᱵ',
                            'ᱫᱟᱹᱨ ᱠᱚᱯᱚᱫ',
                            'ᱯᱟᱹᱱᱤ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱛᱮᱱᱟᱭ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱜᱤᱨᱞ ᱯᱤᱱᱤᱭ ᱠᱚᱯᱚᱫ',
                            'ᱟᱨᱡᱩᱱ ᱠᱚ ᱯᱷᱚᱡᱟᱱ'
                        ],
                        homemade: [
                            'ᱦᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱦᱮᱭᱟᱹᱱ',
                            'ᱦᱟᱞᱤᱠᱟ ᱠᱚᱯᱚᱫ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ᱠᱚᱯᱚᱫ ᱮᱛᱮᱭᱟᱹᱱ ᱠᱮᱨᱟᱢ',
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ',
                            'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ'
                        ],
                        food: [
                            'ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱛᱮᱱᱟᱭ',
                            'ᱯᱟᱹᱱᱤ ᱠᱚᱯᱚᱫ',
                            'ᱦᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱜᱤᱨᱞ ᱯᱤᱱᱤᱭ ᱠᱚᱯᱚᱫ',
                            'ᱟᱨᱡᱩᱱ ᱠᱚ ᱯᱷᱚᱡᱟᱱ'
                        ],
                        homemade: [
                            'ᱦᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱦᱮᱭᱟᱹᱱ',
                            'ᱦᱟᱞᱤᱠᱟ ᱠᱚᱯᱚᱫ'
                        ]
                    }
                }
            }
        }
    },
    Depression: {
        en: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'Engage in light physical activity daily, like walking',
                            'Maintain regular sleep schedule',
                            'Avoid excessive screen time'
                        ],
                        food: [
                            'Eat balanced meals rich in fruits and vegetables',
                            'Limit caffeine and sugary foods',
                            'Stay hydrated'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Ashwagandha powder with warm milk',
                            'Brahmi (Gotu Kola) tea'
                        ],
                        homemade: [
                            'Daily journaling or mindfulness exercises',
                            'Spending time in nature'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'Practice moderate exercise like yoga or stretching',
                            'Avoid isolation, stay socially connected',
                            'Maintain sleep hygiene'
                        ],
                        food: [
                            'Include omega-3 rich foods like flaxseed and fish',
                            'Avoid alcohol and junk food',
                            'Eat small frequent meals'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Shankhpushpi decoction for calming mind',
                            'Saffron in milk (in moderation)'
                        ],
                        homemade: [
                            'Meditation or guided breathing exercises',
                            'Engage in creative hobbies'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'Limit strenuous activity, focus on gentle movement',
                            'Seek professional help if symptoms worsen',
                            'Maintain daily routine with light tasks'
                        ],
                        food: [
                            'Focus on nutrient-dense, easily digestible foods',
                            'Avoid processed and sugary foods',
                            'Stay well hydrated'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Ayurvedic herbs for mood support under supervision',
                            'Regular warm oil head massage (Shirodhara)'
                        ],
                        homemade: [
                            'Support groups or therapy sessions',
                            'Gentle mindful exercises like Tai Chi or yoga'
                        ]
                    }
                }
            }
        },
        hi: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'हर दिन हल्की शारीरिक गतिविधि करें, जैसे चलना',
                            'नियमित नींद का पालन करें',
                            'अत्यधिक स्क्रीन टाइम से बचें'
                        ],
                        food: [
                            'फल और सब्जियों से भरपूर संतुलित भोजन करें',
                            'कैफीन और मीठे खाद्य पदार्थ सीमित करें',
                            'पर्याप्त पानी पिएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'अश्वगंधा पाउडर गर्म दूध के साथ',
                            'ब्राह्मी (गोतु कोला) की चाय'
                        ],
                        homemade: [
                            'दैनिक जर्नलिंग या माइंडफुलनेस अभ्यास',
                            'प्रकृति में समय बिताना'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'योग या स्ट्रेचिंग जैसी मध्यम व्यायाम करें',
                            'अकेले रहने से बचें, सामाजिक रूप से जुड़े रहें',
                            'नींद की आदतों का ध्यान रखें'
                        ],
                        food: [
                            'ओमेगा-3 युक्त भोजन लें जैसे अलसी और मछली',
                            'शराब और जंक फूड से बचें',
                            'छोटे, बार-बार भोजन करें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'शंखपुष्पी का अर्क मस्तिष्क को शांत करने के लिए',
                            'थोड़ी मात्रा में दूध में केसर'
                        ],
                        homemade: [
                            'ध्यान या गाइडेड श्वास अभ्यास',
                            'सृजनात्मक शौक अपनाना'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'कठिन गतिविधियों को सीमित करें, हल्की गतिविधियों पर ध्यान दें',
                            'लक्षण बिगड़ने पर पेशेवर मदद लें',
                            'हल्के कार्यों के साथ दैनिक दिनचर्या बनाए रखें'
                        ],
                        food: [
                            'पोषक तत्वों से भरपूर, आसानी से पचने वाले भोजन पर ध्यान दें',
                            'प्रोसेस्ड और मीठे भोजन से बचें',
                            'पर्याप्त पानी पिएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'मनोवृत्ति समर्थन के लिए आयुर्वेदिक जड़ी-बूटियाँ (पर्यवेक्षण में)',
                            'नियमित गर्म तेल से सिर की मालिश (शिरोधारा)'
                        ],
                        homemade: [
                            'समर्थन समूह या थेरेपी सत्र',
                            'हल्की माइंडफुल एक्सरसाइज जैसे ताई ची या योग'
                        ]
                    }
                }
            }
        },
        od: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ଦୈନିକ ହାଲୁକା ଶାରୀରିକ କ୍ରିୟାକଳାପ କରନ୍ତୁ, ଯଥା ହାଟିବା',
                            'ନିୟମିତ ଶୋଇବା ସମୟ ରଖନ୍ତୁ',
                            'ଅତିରିକ୍ତ ସ୍କ୍ରିନ୍ ସମୟରୁ ବଞ୍ଚନ୍ତୁ'
                        ],
                        food: [
                            'ଫଳ ଏବଂ ସବୁଜ ସାଗ ସହିତ ସନ୍ତୁଳିତ ଭୋଜନ କରନ୍ତୁ',
                            'କ୍ୟାଫିନ୍ ଏବଂ ମିଠା ଖାଦ୍ୟ ହ୍ରାସ କରନ୍ତୁ',
                            'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଉନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଅଶ୍ୱଗନ୍ଧା ପାଉଡର୍ ଗରମ ଦୁଧ ସହିତ',
                            'ବ୍ରାହ୍ମୀ (ଗୋତୁ କୋଲା) ଚା'
                        ],
                        homemade: [
                            'ଦୈନିକ ଜର୍ନାଲିଂ କିମ୍ବା ମାଇଣ୍ଡଫୁଲନେସ୍ ଅଭ୍ୟାସ',
                            'ପ୍ରକୃତିରେ ସମୟ କାଟନ୍ତୁ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ମଧ୍ୟମ ଅଭ୍ୟାସ କରନ୍ତୁ, ଯଥା ଯୋଗ କିମ୍ବା ଷ୍ଟ୍ରେଚିଂ',
                            'ଏକାକୀ ରହିବାରୁ ବଞ୍ଚନ୍ତୁ, ସାମାଜିକ ଭାବେ ସଂଯୁକ୍ତ ରହନ୍ତୁ',
                            'ଶୋଇବା ଆଦତରେ ଧ୍ୟାନ ଦିଅନ୍ତୁ'
                        ],
                        food: [
                            'ଫ୍ଲାକସିଡ୍ ଏବଂ ମାଛ ଭଳି ଓମେଗା-3 ଯୁକ୍ତ ଖାଦ୍ୟ ଖାନ୍ତୁ',
                            'ଆଲକୋହଲ୍ ଏବଂ ଜଙ୍କ ଫୁଡ୍ ଏଡ଼ାନ୍ତୁ',
                            'ଛୋଟ, ବାରମ୍ବାର ଭୋଜନ କରନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ମନକୁ ସାନ୍ତ୍ବନା ଦେବା ପାଇଁ ଶଙ୍ଖପୁଷ୍ପୀ ଡିକୋକସନ୍',
                            'ଦୁଧରେ କେସର୍ (ସମୟ ସୀମିତ)'
                        ],
                        homemade: [
                            'ଧ୍ୟାନ କିମ୍ବା ନିର୍ଦ୍ଦେଶିତ ସ୍ୱାସ୍ତ୍ରୀୟ ଅଭ୍ୟାସ',
                            'ସୃଜନାତ୍ମକ ଶୌକ ଅନୁଷ୍ଠାନ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'କଠିନ ଅଭ୍ୟାସ କମ କରନ୍ତୁ, ହାଲୁକା କ୍ରିୟାକଳାପରେ ଧ୍ୟାନ ଦିଅନ୍ତୁ',
                            'ଲକ୍ଷଣ ବଢିଲେ ବୃହତ୍ତର ସହାୟତା ନିଅନ୍ତୁ',
                            'ଦୈନିକ କାର୍ଯ୍ୟ ସହିତ ହାଲୁକା ଦୌରାନ୍ତୁ'
                        ],
                        food: [
                            'ପୋଷକ ତତ୍ତ୍ୱରେ ଧନ୍ୟ ଭୋଜନ ଖାନ୍ତୁ',
                            'ପ୍ରୋସେସ୍ ଏବଂ ମିଠା ଖାଦ୍ୟ ବଞ୍ଚନ୍ତୁ',
                            'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଉନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ମନୋଭାବ ସହାୟତା ପାଇଁ ଆୟୁର୍ବେଦିକ ଜଡିବୁଟି (ପର୍ଯ୍ୟାବେକ୍ଷଣରେ)',
                            'ନିୟମିତ ଗରମ ତେଲରେ ସିର ମାସାଜ (ଶିରୋଧାରା)'
                        ],
                        homemade: [
                            'ସମର୍ଥନ ସମୂହ କିମ୍ବା ଥେରାପି ସେସନ୍',
                            'ହାଲୁକା ମାଇଣ୍ଡଫୁଲ ଅଭ୍ୟାସ, ଯଥା ତାଇ ଚି କିମ୍ବା ଯୋଗ'
                        ]
                    }
                }
            }
        },
        sat: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ᱟᱹᱱ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                            'ᱠᱮᱨᱟᱢ ᱟᱹᱱ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                        ],
                        food: [
                            'ᱡᱤᱡ ᱠᱚᱯᱚᱫ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ',
                            'ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱟᱨᱡᱩᱱ ᱠᱚ ᱯᱷᱚᱡᱟᱱ',
                            'ᱵᱨᱟᱦᱢᱤ ᱠᱚᱯᱚᱫ'
                        ],
                        homemade: [
                            'ᱰᱟᱹᱱᱤᱠ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                            'ᱯᱟᱹᱱ ᱨᱮ ᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱠᱮᱨᱟᱢ',
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ',
                            'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                        ],
                        food: [
                            'ᱚᱢᱮᱜᱟ-3 ᱤᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱵᱟᱹᱲᱛᱤᱭ ᱠᱮᱨᱟᱢ',
                            'ᱟᱞᱟᱠᱚହᱚᱞ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                            'ᱠᱚᱯᱚᱫ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱥᱷᱟᱱᱠᱷᱯᱩᱥᱯᱤ ᱰᱤᱠᱚᱠᱥᱟᱱ ᱠᱚ ᱦᱟᱹᱱ ᱢᱮᱭᱟᱹᱱ',
                            'ᱪᱮᱥᱫᱚᱹᱱ ᱠᱚ ᱵᱟᱹᱱ ᱢᱤᱭᱟᱹᱱ'
                        ],
                        homemade: [
                            'ᱰᱟᱹᱱᱤᱠ ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                            'ᱜᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ',
                            'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                        ],
                        food: [
                            'ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                            'ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ',
                            'ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱟᱹᱱ ᱚᱨᱯᱤ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ',
                            'ᱶᱤᱨᱚᱫ ᱮᱹᱱ ᱠᱚᱯᱚᱫ'
                        ],
                        homemade: [
                            'ᱠᱟᱹᱱᱟ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ',
                            'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                        ]
                    }
                }
            }
        }
    },
    Anxiety: {
        en: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'Engage in light exercise daily, like walking or stretching',
                            'Maintain a regular sleep routine',
                            'Limit screen time before bed'
                        ],
                        food: [
                            'Eat balanced meals rich in fruits and vegetables',
                            'Limit caffeine and processed foods',
                            'Stay hydrated'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Ashwagandha powder with warm milk',
                            'Brahmi (Gotu Kola) tea for calming nerves'
                        ],
                        homemade: [
                            'Practice mindfulness or deep-breathing exercises',
                            'Spend time in nature or with loved ones'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'Practice yoga, tai chi, or other low-impact exercises',
                            'Avoid isolation, maintain social connections',
                            'Ensure regular sleep and rest'
                        ],
                        food: [
                            'Include omega-3 rich foods like fish, flaxseed, or walnuts',
                            'Avoid alcohol and high-sugar foods',
                            'Eat smaller, frequent meals'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Shankhpushpi decoction for mental calm',
                            'Saffron in warm milk (in moderation)'
                        ],
                        homemade: [
                            'Meditation or guided relaxation exercises',
                            'Engage in hobbies and creative activities'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'Limit strenuous activity, focus on gentle movements',
                            'Seek professional help if symptoms worsen',
                            'Maintain a structured daily routine'
                        ],
                        food: [
                            'Focus on easily digestible, nutrient-dense foods',
                            'Avoid caffeine, processed, and junk foods',
                            'Stay well hydrated'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'Ayurvedic herbs for mood support under supervision',
                            'Warm oil head massage (Shirodhara) for relaxation'
                        ],
                        homemade: [
                            'Therapy sessions or support groups',
                            'Gentle mindful exercises like yoga or Tai Chi'
                        ]
                    }
                }
            }
        },
        hi: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'हर दिन हल्का व्यायाम करें, जैसे चलना या स्ट्रेचिंग',
                            'नियमित नींद का पालन करें',
                            'सोने से पहले स्क्रीन टाइम सीमित करें'
                        ],
                        food: [
                            'फल और सब्जियों से भरपूर संतुलित भोजन करें',
                            'कैफीन और प्रोसेस्ड फूड सीमित करें',
                            'पर्याप्त पानी पिएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'अश्वगंधा पाउडर गर्म दूध के साथ',
                            'ब्राह्मी (गोतु कोला) की चाय'
                        ],
                        homemade: [
                            'माइंडफुलनेस या गहरी साँस लेने के अभ्यास करें',
                            'प्रकृति या प्रियजनों के साथ समय बिताएँ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'योग, ताई ची या अन्य हल्की एक्सरसाइज करें',
                            'अकेले रहने से बचें, सामाजिक रूप से जुड़े रहें',
                            'नियमित नींद और आराम सुनिश्चित करें'
                        ],
                        food: [
                            'ओमेगा-3 युक्त खाद्य पदार्थ लें, जैसे मछली, अलसी, या अखरोट',
                            'शराब और अधिक शक्कर वाले खाद्य पदार्थ से बचें',
                            'छोटे और बार-बार भोजन करें'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'मस्तिष्क को शांत करने के लिए शंखपुष्पी का अर्क',
                            'गर्म दूध में केसर (सावधानी से)'
                        ],
                        homemade: [
                            'ध्यान या गाइडेड रिलैक्सेशन अभ्यास करें',
                            'सृजनात्मक गतिविधियों में भाग लें'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'कठिन गतिविधियों को सीमित करें, हल्की गतिविधियों पर ध्यान दें',
                            'लक्षण बिगड़ने पर पेशेवर मदद लें',
                            'संरचित दैनिक दिनचर्या बनाए रखें'
                        ],
                        food: [
                            'आसानी से पचने वाले, पोषक तत्वों से भरपूर भोजन पर ध्यान दें',
                            'कैफीन, प्रोसेस्ड और जंक फूड से बचें',
                            'पर्याप्त पानी पिएँ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'मनोवृत्ति समर्थन के लिए आयुर्वेदिक जड़ी-बूटियाँ (पर्यवेक्षण में)',
                            'आराम के लिए गर्म तेल से सिर की मालिश (शिरोधारा)'
                        ],
                        homemade: [
                            'थेरैपी सत्र या समर्थन समूह में भाग लें',
                            'हल्की माइंडफुल एक्सरसाइज जैसे योग या ताई ची'
                        ]
                    }
                }
            }
        },
        od: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ଦୈନିକ ହାଲୁକା ଅଭ୍ୟାସ କରନ୍ତୁ, ଯଥା ହାଟିବା କିମ୍ବା ସ୍ଟ୍ରେଚ୍ କରିବା',
                            'ନିୟମିତ ଶୋଇବା ସମୟ ରଖନ୍ତୁ',
                            'ସୋଇବା ପୂର୍ବରୁ ସ୍କ୍ରିନ୍ ସମୟ ହ୍ରାସ କରନ୍ତୁ'
                        ],
                        food: [
                            'ଫଳ ଏବଂ ସବୁଜ ସାଗ ସହିତ ସନ୍ତୁଳିତ ଭୋଜନ କରନ୍ତୁ',
                            'କ୍ୟାଫିନ୍ ଏବଂ ପ୍ରୋସେସ୍ ଖାଦ୍ୟ ହ୍ରାସ କରନ୍ତୁ',
                            'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଉନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ଅଶ୍ୱଗନ୍ଧା ପାଉଡର୍ ଗରମ ଦୁଧ ସହିତ',
                            'ବ୍ରାହ୍ମୀ (ଗୋତୁ କୋଲା) ଚା'
                        ],
                        homemade: [
                            'ମାଇଣ୍ଡଫୁଲନେସ୍ କିମ୍ବା ଗଭୀର ଶ୍ୱାସ ଅଭ୍ୟାସ',
                            'ପ୍ରକୃତି କିମ୍ବା ପ୍ରିୟଜନ ସହିତ ସମୟ ବିତାନ୍ତୁ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ଯୋଗ, ତାଇ ଚି କିମ୍ବା ହାଲୁକା ଅଭ୍ୟାସ କରନ୍ତୁ',
                            'ଏକାକୀ ରହିବାରୁ ବଞ୍ଚନ୍ତୁ, ସାମାଜିକ ଭାବେ ସଂଯୁକ୍ତ ରହନ୍ତୁ',
                            'ନିୟମିତ ଶୋଇବା ଏବଂ ବିଶ୍ରାମ ନିଶ୍ଚିତ କରନ୍ତୁ'
                        ],
                        food: [
                            'ଫିସ୍, ଫ୍ଲାକସିଡ୍ କିମ୍ବା ଓୱାଲନଟ୍ ଭଳି ଓମେଗା-3 ଖାଦ୍ୟ ଖାନ୍ତୁ',
                            'ଆଲକୋହଲ୍ ଏବଂ ଅଧିକ ସ୍ୱୀଟ୍ ଖାଦ୍ୟ ଏଡ଼ାନ୍ତୁ',
                            'ଛୋଟ, ବାରମ୍ବାର ଭୋଜନ କରନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ମନକୁ ସାନ୍ତ୍ବନା ଦେବା ପାଇଁ ଶଙ୍ଖପୁଷ୍ପୀ ଡିକୋକସନ୍',
                            'ଦୁଧରେ କେସର୍ (ସମୟ ସୀମିତ)'
                        ],
                        homemade: [
                            'ଧ୍ୟାନ କିମ୍ବା ଗାଇଡେଡ୍ ରିଲାକ୍ସେସନ୍',
                            'ସୃଜନାତ୍ମକ କାର୍ଯ୍ୟରେ ଅଂଶ ନିଅନ୍ତୁ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'କଠିନ ଅଭ୍ୟାସ କମ କରନ୍ତୁ, ହାଲୁକା କ୍ରିୟାକଳାପରେ ଧ୍ୟାନ ଦିଅନ୍ତୁ',
                            'ଲକ୍ଷଣ ବଢିଲେ ପେଶାଦାର ସହାୟତା ନିଅନ୍ତୁ',
                            'ସଂରଚିତ ଦୈନିକ ଦିନଚର୍ଯ୍ୟା ରଖନ୍ତୁ'
                        ],
                        food: [
                            'ପୋଷକ ତତ୍ତ୍ୱରେ ଧନ୍ୟ ଏବଂ ସହଜରେ ପଚନ ଖାଦ୍ୟ ଖାନ୍ତୁ',
                            'କ୍ୟାଫିନ୍, ପ୍ରୋସେସ୍ ଏବଂ ଜଙ୍କ ଫୁଡ୍ ଏଡ଼ାନ୍ତୁ',
                            'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଉନ୍ତୁ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ମନୋଭାବ ସହାୟତା ପାଇଁ ଆୟୁର୍ବେଦିକ ଜଡିବୁଟି (ପର୍ଯ୍ୟାବେକ୍ଷଣରେ)',
                            'ସାନ୍ତ୍ବନା ପାଇଁ ଗରମ ତେଲରେ ସିର ମାସାଜ (ଶିରୋଧାରା)'
                        ],
                        homemade: [
                            'ଥେରାପି ସେସନ୍ କିମ୍ବା ସମର୍ଥନ ଦଳରେ ଅଂଶ ନିଅନ୍ତୁ',
                            'ହାଲୁକା ମାଇଣ୍ଡଫୁଲ୍ ଅଭ୍ୟାସ, ଯଥା ଯୋଗ କିମ୍ବା ତାଇ ଚି'
                        ]
                    }
                }
            }
        },
        sat: {
            stages: {
                stage1: {
                    constraints: {
                        physical: [
                            'ᱟᱹᱱ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                            'ᱠᱮᱨᱟᱢ ᱟᱹᱱ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                        ],
                        food: [
                            'ᱡᱤᱡ ᱠᱚᱯᱚᱫ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ',
                            'ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱟᱨᱡᱩᱱ ᱠᱚ ᱯᱷᱚᱡᱟᱱ',
                            'ᱵᱨᱟᱦᱢᱤ ᱠᱚᱯᱚᱫ'
                        ],
                        homemade: [
                            'ᱰᱟᱹᱱᱤᱠ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                            'ᱯᱟᱹᱱ ᱨᱮ ᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                        ]
                    }
                },
                stage2: {
                    constraints: {
                        physical: [
                            'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱠᱮᱨᱟᱢ',
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ',
                            'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                        ],
                        food: [
                            'ᱚᱢᱮᱜᱟ-3 ᱤᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱵᱟᱹᱲᱛᱤᱭ ᱠᱮᱨᱟᱢ',
                            'ᱟᱞᱟᱠᱚହᱚᱞ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                            'ᱠᱚᱯᱚᱫ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱥᱷᱟᱱᱠᱷᱯᱩᱥᱯᱤ ᱰᱤᱠᱚᱠᱥᱟᱱ ᱠᱚ ᱦᱟᱹᱱ ᱢᱮᱭᱟᱹᱱ',
                            'ᱪᱮᱥᱫᱚᱹᱱ ᱠᱚ ᱵᱟᱹᱱ ᱢᱤᱭᱟᱹᱱ'
                        ],
                        homemade: [
                            'ᱰᱟᱹᱱᱤᱠ ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                            'ᱜᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                        ]
                    }
                },
                stage3: {
                    constraints: {
                        physical: [
                            'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                            'ᱵᱟᱹᱲᱛᱤᱭ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ',
                            'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                        ],
                        food: [
                            'ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                            'ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ',
                            'ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                        ]
                    },
                    remedies: {
                        ayurvedic: [
                            'ᱟᱹᱱ ᱚᱨᱯᱤ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ',
                            'ᱶᱤᱨᱚᱫ ᱮᱹᱱ ᱠᱚᱯᱚᱫ'
                        ],
                        homemade: [
                            'ᱠᱟᱹᱱᱟ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ',
                            'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                        ]
                    }
                }
            }
        }
    },
    'Common Cold': {
    en: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'Rest as much as possible',
                        'Avoid strenuous activities',
                        'Keep warm and comfortable'
                    ],
                    food: [
                        'Drink plenty of fluids like water, herbal teas, and soups',
                        'Eat light, easily digestible meals',
                        'Avoid junk food and excessive sugar'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Turmeric milk for boosting immunity',
                        'Ginger tea to soothe the throat'
                    ],
                    homemade: [
                        'Steam inhalation with eucalyptus or menthol',
                        'Honey with warm water for throat relief'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'Continue light rest but do gentle walks if possible',
                        'Avoid crowded places to prevent spreading',
                        'Maintain good hygiene and handwashing'
                    ],
                    food: [
                        'Include vitamin C rich foods like oranges, guava, and amla',
                        'Consume warm soups and broths',
                        'Avoid cold drinks and fried foods'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Triphala decoction for immunity support',
                        'Tulsi (Holy Basil) tea for respiratory comfort'
                    ],
                    homemade: [
                        'Saltwater gargle to relieve sore throat',
                        'Use a humidifier to ease congestion'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'Seek medical advice if symptoms worsen or persist',
                        'Continue rest and avoid overexertion',
                        'Maintain structured daily routine'
                    ],
                    food: [
                        'Focus on nutrient-dense foods like soups, vegetables, and fruits',
                        'Stay hydrated with warm fluids',
                        'Avoid processed and junk foods'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Ayurvedic immunity-boosting herbs under supervision',
                        'Steam with herbal infusions for congestion'
                    ],
                    homemade: [
                        'Follow prescribed medications if recommended',
                        'Gentle breathing exercises to ease nasal congestion'
                    ]
                }
            }
        }
    },
    hi: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ज्यादा आराम करें',
                        'कठिन गतिविधियों से बचें',
                        'गर्म और आरामदायक रहें'
                    ],
                    food: [
                        'पर्याप्त पानी, हर्बल चाय और सूप पिएँ',
                        'हल्का और आसानी से पचने वाला भोजन करें',
                        'जंक फूड और अधिक शक्कर से बचें'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'प्रतिरक्षा बढ़ाने के लिए हल्दी वाला दूध',
                        'गले को आराम देने के लिए अदरक की चाय'
                    ],
                    homemade: [
                        'यूकेलिप्टस या मेंथॉल के साथ भाप लेना',
                        'गर्म पानी में शहद गले के लिए'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'हल्की सैर करें, पर ज्यादा प्रयास न करें',
                        'भीड़भाड़ वाली जगहों से बचें',
                        'साफ़-सफ़ाई और हाथ धोना बनाए रखें'
                    ],
                    food: [
                        'विटामिन C वाले फल लें, जैसे संतरा, अमरूद, आंवला',
                        'गर्म सूप और शोरबा लें',
                        'ठंडे पेय और तला हुआ भोजन न लें'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'प्रतिरक्षा के लिए त्रिफला का अर्क',
                        'तुलसी की चाय से सांस संबंधी आराम'
                    ],
                    homemade: [
                        'गले में राहत के लिए नमक पानी से गरारे',
                        'नाक बंद होने पर ह्यूमिडिफायर का उपयोग'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'यदि लक्षण बढ़ें तो डॉक्टर से सलाह लें',
                        'आराम जारी रखें, अधिक मेहनत न करें',
                        'दैनिक दिनचर्या बनाए रखें'
                    ],
                    food: [
                        'सूप, सब्जियां और फल जैसी पौष्टिक चीज़ें खाएँ',
                        'गर्म तरल पदार्थ से हाइड्रेटेड रहें',
                        'प्रोसेस्ड और जंक फूड से बचें'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'पर्यवेक्षण में आयुर्वेदिक प्रतिरक्षा बढ़ाने वाली जड़ी-बूटियाँ',
                        'भाप में हर्बल इन्फ्यूज़न से नाक की सफाई'
                    ],
                    homemade: [
                        'जरूरी हो तो दवा लें',
                        'नाक बंद होने पर हल्की सांस की एक्सरसाइज'
                    ]
                }
            }
        }
    },
    od: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ଅଧିକ ଆରାମ କରନ୍ତୁ',
                        'କଠିନ କାର୍ଯ୍ୟକଳାପ ଏଡାନ୍ତୁ',
                        'ଗରମ ଏବଂ ସୁବିଧାଜନକ ରୁହନ୍ତୁ'
                    ],
                    food: [
                        'ପର୍ଯ୍ୟାପ୍ତ ପାଣି, ହର୍ବାଲ ଚା ଏବଂ ସୁପ୍ ପିଉନ୍ତୁ',
                        'ହଲକା ଏବଂ ସହଜରେ ପଚିବା ଭୋଜନ କରନ୍ତୁ',
                        'ଜଙ୍କ ଫୁଡ୍ ଏବଂ ଅଧିକ ଚିନି ଏଡ଼ାନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ରୋଗ ପ୍ରତିରୋଧକ ଶକ୍ତି ବଢ଼ାଇବା ପାଇଁ ହଳଦୀ ଦୁଧ',
                        'ଗଳା ଆରାମ ପାଇଁ ଅଦରକ ଚା'
                    ],
                    homemade: [
                        'ୟୁକ୍ଲିପ୍ଟସ୍ କିମ୍ବା ମେନ୍ଥଲ୍ ସହିତ ଭାପ ନିଅନ୍ତୁ',
                        'ଗରମ ପାଣି ସହିତ ମଧୁ ଗଳା ପାଇଁ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ହଲୁକା ହାଟିବା କରନ୍ତୁ, କିନ୍ତୁ ଅଧିକ ପ୍ରୟାସ ନ କରନ୍ତୁ',
                        'ଭିଡ଼-ଭାଡ଼ ବାଳିକା ସ୍ଥାନ ଏଡ଼ାନ୍ତୁ',
                        'ସଫା ସୁଥରା ଏବଂ ହାତ ଧୋଇବା ରକ୍ଷା କରନ୍ତୁ'
                    ],
                    food: [
                        'ଭିଟାମିନ୍ C ରେ ଧନ୍ୟ ଫଳ ନିଅନ୍ତୁ, ଯଥା କମଳା, ଗୁଆବା, ଆମ୍ବୁଲା',
                        'ଗରମ ସୁପ୍ ଏବଂ ଷୋର୍ବା ଖାନ୍ତୁ',
                        'ଠଣ୍ଡା ପାଣି ଏବଂ ତେଲ ମାଳା ଖାଦ୍ୟ ଏଡ଼ାନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ପ୍ରତିରୋଧକ ଶକ୍ତି ବଢ଼ାଇବା ପାଇଁ ତ୍ରିଫଳା ଡିକୋକସନ୍',
                        'ସ୍ୱାସ ଆରାମ ପାଇଁ ତୁଳସୀ ଚା'
                    ],
                    homemade: [
                        'ଗଳା ଆରାମ ପାଇଁ ଲୁଣିପାଣି ଗରାରେ',
                        'ନାକ ଖୋଲା ପାଇଁ ହ୍ୟୁମିଡିଫାୟର୍ ବ୍ୟବହାର କରନ୍ତୁ'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ଲକ୍ଷଣ ଗମ୍ଭୀର ହେଲେ ଡାକ୍ତର ସହାୟତା ନିଅନ୍ତୁ',
                        'ଆରାମ ଜାରି ରଖନ୍ତୁ, ଅଧିକ କ୍ଷମତା ନ ବ୍ୟବହାର କରନ୍ତୁ',
                        'ଦୈନିକ ଦିନଚର୍ଯ୍ୟା ରଖନ୍ତୁ'
                    ],
                    food: [
                        'ପୋଷକ ତତ୍ତ୍ୱରେ ଧନ୍ୟ ସୁପ୍, ସବୁଜ ସବ୍ଜୀ ଏବଂ ଫଳ ଖାନ୍ତୁ',
                        'ଗରମ ତରଳ ଦ୍ରବ୍ୟ ସହିତ ପାଣି ପିଇବାରେ ରହନ୍ତୁ',
                        'ପ୍ରୋସେସ୍ ଏବଂ ଜଙ୍କ ଫୁଡ୍ ଏଡ଼ାନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ପର୍ଯ୍ୟବେକ୍ଷଣ ଅଧୀନ ଆୟୁର୍ବେଦିକ ଜଡିବୁଟି',
                        'ନାକ ଖୋଲା ପାଇଁ ହର୍ବାଲ ଭାପ'
                    ],
                    homemade: [
                        'ଦରକାର ପଡ଼ିଲେ ଔଷଧ ନିଅନ୍ତୁ',
                        'ହଳକା ସ୍ୱାସ ଅଭ୍ୟାସ ନାକ ଖୋଲା ପାଇଁ'
                    ]
                }
            }
        }
    },
    sat: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ᱟᱹᱱ ᱵᱟᱹᱲ ᱠᱚᱯᱚᱫ',
                        'ᱚᱞ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱟᱹᱱ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱡᱮᱠᱟ ᱠᱚᱯᱚᱫ ᱠᱚᱯᱚᱫ ᱨᱮ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                        'ᱡᱮᱠᱟ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱠᱮᱨᱟᱢ ᱟᱹᱱ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱦᱟᱞᱰᱤ ᱰᱩᱰᱷ ᱠᱚ ᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱡᱤᱡ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱵᱮᱭᱮᱫ ᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                        'ᱢᱟᱦᱮᱰ ᱡᱮᱠᱟ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ᱚᱞ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱵᱟᱹᱲᱛᱤᱭ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ',
                        'ᱠᱮᱨᱟᱢ ᱟᱹᱱ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱵᱤᱛᱟᱢᱤᱱ C ᱟᱹᱱ ᱡᱮᱠᱟ ᱠᱚᱯᱚᱫ',
                        'ᱡᱮᱠᱟ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱛᱨᱤᱯᱵᱟᱞᱟ ᱠᱚ ᱦᱟᱹᱱ ᱢᱮᱭᱟᱹᱱ',
                        'ᱛᱩᱞᱥᱤ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱡᱮᱠᱟ ᱠᱚᱯᱚᱫ',
                        'ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ᱵᱟᱹᱲᱛᱤᱭ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ',
                        'ᱚᱞ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱟᱹᱱ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱡᱮᱠᱟ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱵᱮᱭᱮᱫ ᱡᱮᱠᱟ ᱠᱚᱯᱚᱫ',
                        'ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱟᱹᱱ ᱚᱨᱯᱤ ᱠᱚᱯᱚᱫ',
                        'ᱵᱤᱨᱚᱫ ᱮᱹᱱ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱠᱟᱹᱱᱟ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                    ]
                }
            }
        }
    }
},
    Gastritis: {
    en: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'Avoid stress and get adequate rest',
                        'Avoid smoking and alcohol',
                        'Engage in light physical activity like walking'
                    ],
                    food: [
                        'Eat small, frequent meals',
                        'Avoid spicy, fried, and acidic foods',
                        'Stay hydrated with water and herbal teas'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Aloe vera juice in small amounts',
                        'Licorice root tea to soothe stomach lining'
                    ],
                    homemade: [
                        'Warm water with honey before meals',
                        'Avoid eating late at night'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'Continue stress management techniques like meditation',
                        'Avoid heavy lifting or strenuous exercises',
                        'Maintain a regular sleep schedule'
                    ],
                    food: [
                        'Include easily digestible foods like rice, khichdi, and steamed vegetables',
                        'Avoid caffeine and carbonated drinks',
                        'Chew food properly and eat slowly'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Triphala decoction to support digestion',
                        'Fennel seeds soaked in water for stomach comfort'
                    ],
                    homemade: [
                        'Ginger tea in moderation',
                        'Warm compress on the stomach to relieve discomfort'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'Consult a doctor if symptoms persist or worsen',
                        'Avoid all trigger foods and heavy exertion',
                        'Follow a structured daily routine'
                    ],
                    food: [
                        'Focus on bland, nutrient-rich foods like porridge and boiled vegetables',
                        'Drink warm fluids frequently',
                        'Avoid processed, fried, and spicy foods entirely'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Ayurvedic digestive herbs under supervision',
                        'Shatavari or licorice-based remedies for gastric relief'
                    ],
                    homemade: [
                        'Follow prescribed medications if recommended',
                        'Gentle stomach massage or relaxation techniques'
                    ]
                }
            }
        }
    },
    hi: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'तनाव से बचें और पर्याप्त आराम करें',
                        'धूम्रपान और शराब से बचें',
                        'हल्की शारीरिक गतिविधि करें, जैसे चलना'
                    ],
                    food: [
                        'छोटे और बार-बार भोजन करें',
                        'मसालेदार, तला हुआ और अम्लीय भोजन से बचें',
                        'पानी और हर्बल चाय से हाइड्रेटेड रहें'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'थोड़ी मात्रा में एलोवेरा जूस',
                        'पेट की परत को शांत करने के लिए मुलेठी की चाय'
                    ],
                    homemade: [
                        'भोजन से पहले गर्म पानी में शहद लें',
                        'रात में देर से भोजन न करें'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ध्यान जैसी तनाव प्रबंधन तकनीक जारी रखें',
                        'भारी व्यायाम या कठिन काम से बचें',
                        'नियमित नींद का पालन करें'
                    ],
                    food: [
                        'आसानी से पचने वाले भोजन लें जैसे चावल, खिचड़ी, उबली सब्जियाँ',
                        'कैफीन और कार्बोनेटेड ड्रिंक्स से बचें',
                        'भोजन को ठीक से चबाएँ और धीरे-धीरे खाएँ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'पाचन सहायता के लिए त्रिफला का अर्क',
                        'पेट के आराम के लिए सौंफ के बीज पानी में भिगोकर लें'
                    ],
                    homemade: [
                        'मोडरेशन में अदरक की चाय',
                        'पेट में दर्द के लिए गर्म सेक'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'लक्षण बने रहें या बिगड़ें तो डॉक्टर से सलाह लें',
                        'सभी ट्रिगर फूड और भारी मेहनत से बचें',
                        'संरचित दैनिक दिनचर्या बनाए रखें'
                    ],
                    food: [
                        'हल्का, पोषक तत्वों से भरपूर भोजन लें जैसे दलिया और उबली सब्जियाँ',
                        'बार-बार गर्म तरल पदार्थ पिएँ',
                        'प्रोसेस्ड, तला हुआ और मसालेदार भोजन पूरी तरह से न लें'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'पर्यवेक्षण में आयुर्वेदिक पाचन जड़ी-बूटियाँ',
                        'शतावरी या मुलेठी आधारित पेट राहत उपाय'
                    ],
                    homemade: [
                        'जरूरत हो तो दवा लें',
                        'हल्की पेट की मालिश या रिलैक्सेशन तकनीक'
                    ]
                }
            }
        }
    },
    od: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ଚିନ୍ତା ଏବଂ ଯଥେଷ୍ଟ ଆରାମ କରନ୍ତୁ',
                        'ଧୂମପାନ ଏବଂ ମଦ୍ୟପାନ ଏଡ଼ାନ୍ତୁ',
                        'ହଲୁକା ଶାରୀରିକ କାର୍ଯ୍ୟକଳାପ କରନ୍ତୁ, ଯଥା ହାଟିବା'
                    ],
                    food: [
                        'ଛୋଟ ଏବଂ ବାରମ୍ବାର ଭୋଜନ କରନ୍ତୁ',
                        'ମସାଲା ଏବଂ ତେଲ ଖାଦ୍ୟ ଏଡ଼ାନ୍ତୁ',
                        'ପାଣି ଏବଂ ହର୍ବାଲ ଚା ସହିତ ହାଇଡ୍ରେଟ ରୁହନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ସାଧାରଣ ପରିମାଣରେ ଏଲୋଭେରା ରସ',
                        'ପେଟ ଶାନ୍ତ କରିବା ପାଇଁ ମୁଳଠୀ ଚା'
                    ],
                    homemade: [
                        'ଭୋଜନ ପୂର୍ବରୁ ଗରମ ପାଣି ସହିତ ମଧୁ',
                        'ରାତିରେ ବିଳମ୍ବ ଭୋଜନ ନ କରନ୍ତୁ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ଧ୍ୟାନ ଭଳି ଚିନ୍ତା ପରିଚାଳନା ପଦ୍ଧତି ଚାଲୁ ରଖନ୍ତୁ',
                        'ଭାରି କାର୍ଯ୍ୟ କିମ୍ବା ଶାରୀରିକ କାର୍ଯ୍ୟକଳାପ ଏଡ଼ାନ୍ତୁ',
                        'ନିୟମିତ ଶୋଇବା ସମୟ ରଖନ୍ତୁ'
                    ],
                    food: [
                        'ସହଜରେ ପଚିବା ଖାଦ୍ୟ ନିଅନ୍ତୁ, ଯଥା ଚାଉଳ, ଖିଚଡ଼ି, ଭାପ ଶାକ',
                        'କ୍ୟାଫିନ୍ ଏବଂ କାର୍ବୋନେଟେଡ୍ ଡ୍ରିଙ୍କ୍ ଏଡ଼ାନ୍ତୁ',
                        'ଖାଦ୍ୟ ଭଲରେ ଚବାନ୍ତୁ ଏବଂ ଧୀରେ ଖାନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ପାଚନ ସହାୟତା ପାଇଁ ତ୍ରିଫଳା ଡିକୋକସନ୍',
                        'ପେଟ ସୁବିଧା ପାଇଁ ସାଉଫ ଦାନା ପାଣିରେ ଭିଗୋଇ'
                    ],
                    homemade: [
                        'ମୋଡେରେସନରେ ଅଦରକ ଚା',
                        'ପେଟ ଆରାମ ପାଇଁ ଗରମ ସେକ୍'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ଲକ୍ଷଣ ଥିଲେ ବା ବଢ଼ିଲେ ଡାକ୍ତରଙ୍କୁ ଦେଖନ୍ତୁ',
                        'ସମସ୍ତ ଟ୍ରିଗର୍ ଖାଦ୍ୟ ଏବଂ ଭାରି କାମ ଏଡ଼ାନ୍ତୁ',
                        'ଦୈନିକ ଦିନଚର୍ଯ୍ୟା ରଖନ୍ତୁ'
                    ],
                    food: [
                        'ହାଲୁକା, ପୋଷକ ଖାଦ୍ୟ ନିଅନ୍ତୁ, ଯଥା ଦଳିଆ ଏବଂ ଉବଲା ସବ୍ଜୀ',
                        'ଗରମ ତରଳ ସେବନ ଆବଶ୍ୟକ',
                        'ପ୍ରୋସେସ୍, ତେଲ ଏବଂ ମସାଲା ଖାଦ୍ୟ ଏଡ଼ାନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ପର୍ଯ୍ୟବେକ୍ଷଣ ଅଧୀନ ଆୟୁର୍ବେଦିକ ଜଡିବୁଟି',
                        'ଶତାବରୀ କିମ୍ବା ମୁଳଠୀ ଆଧାରିତ ଉପଚାର'
                    ],
                    homemade: [
                        'ଆବଶ୍ୟକ ହେଲେ ଔଷଧ ନିଅନ୍ତୁ',
                        'ହଳୁକା ପେଟ ମାସାଜ କିମ୍ବା ରିଲାକ୍ସେସନ୍ ପଦ୍ଧତି'
                    ]
                }
            }
        }
    },
    sat: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ᱟᱹᱱ ᱠᱚᱯᱚᱫ ᱠᱚᱯᱚᱫ',
                        'ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱠᱮᱨᱟᱢ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱟᱹᱱ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱟᱹᱱ ᱡᱤᱡ ᱠᱚᱯᱚᱫ',
                        'ᱵᱤᱨᱚᱫ ᱮᱹᱱ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱢᱟᱦᱮᱰ ᱡᱮᱠᱟ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ᱠᱮᱨᱟᱢ ᱟᱹᱱ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱚᱞ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱡᱮᱠᱟ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ',
                        'ᱟᱹᱱ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱛᱨᱤᱯᱵᱟᱞᱟ ᱠᱚ ᱦᱟᱹᱱ ᱢᱮᱭᱟᱹᱱ',
                        'ᱵᱤᱨᱚᱫ ᱮᱹᱱ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱠᱮᱨᱟᱢ',
                        'ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱟᱹᱱ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱟᱹᱱ ᱚᱨᱯᱤ ᱠᱚᱯᱚᱫ',
                        'ᱶᱤᱨᱚᱫ ᱮᱹᱱ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱠᱟᱹᱱᱟ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ]
                }
            }
        }
    }
},
    Insomnia: {
    en: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'Maintain a consistent sleep schedule',
                        'Avoid screens 1 hour before bedtime',
                        'Engage in light physical activity during the day'
                    ],
                    food: [
                        'Avoid caffeine and heavy meals at night',
                        'Include warm milk or herbal teas',
                        'Stay hydrated throughout the day'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Ashwagandha powder in warm milk',
                        'Brahmi (Gotu Kola) tea for relaxation'
                    ],
                    homemade: [
                        'Practice deep breathing or meditation before bed',
                        'Listen to calming music or nature sounds'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'Practice gentle yoga or stretching in the evening',
                        'Avoid napping during the day',
                        'Keep the bedroom dark, cool, and quiet'
                    ],
                    food: [
                        'Eat light, easy-to-digest dinners',
                        'Avoid alcohol and sugar before bed',
                        'Include foods rich in magnesium like nuts and seeds'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Shankhpushpi decoction for mental calm',
                        'Saffron in warm milk (moderation)'
                    ],
                    homemade: [
                        'Guided relaxation or progressive muscle relaxation',
                        'Journaling or writing down worries before bed'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'Consult a sleep specialist if insomnia persists',
                        'Maintain a structured daily routine',
                        'Avoid all stimulants and late-night activities'
                    ],
                    food: [
                        'Stick to bland, nutrient-rich dinners',
                        'Drink warm fluids before bedtime',
                        'Avoid processed, fried, and caffeinated foods entirely'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Ayurvedic herbs for sleep support under supervision',
                        'Shirodhara (warm oil head therapy) for deep relaxation'
                    ],
                    homemade: [
                        'Follow professional therapy or counseling',
                        'Gentle mindfulness or yoga exercises in the evening'
                    ]
                }
            }
        }
    },
    hi: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'नियमित नींद का समय बनाए रखें',
                        'सोने से 1 घंटा पहले स्क्रीन से बचें',
                        'दिन में हल्की शारीरिक गतिविधि करें'
                    ],
                    food: [
                        'रात में कैफीन और भारी भोजन से बचें',
                        'गर्म दूध या हर्बल चाय शामिल करें',
                        'दिनभर पर्याप्त पानी पिएँ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'गर्म दूध में अश्वगंधा पाउडर',
                        'ब्राह्मी (गोतु कोला) की चाय'
                    ],
                    homemade: [
                        'सोने से पहले ध्यान या गहरी साँस अभ्यास',
                        'शांत संगीत या प्रकृति की आवाज़ सुनें'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'शाम को हल्का योग या स्ट्रेचिंग करें',
                        'दिन में झपकी से बचें',
                        'शयनकक्ष को अंधेरा, ठंडा और शांत रखें'
                    ],
                    food: [
                        'हल्का और पचने में आसान रात का भोजन लें',
                        'सोने से पहले शराब और चीनी से बचें',
                        'मैग्नीशियम युक्त खाद्य पदार्थ शामिल करें जैसे नट्स और बीज'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'मानसिक शांति के लिए शंखपुष्पी अर्क',
                        'गर्म दूध में केसर (सावधानी से)'
                    ],
                    homemade: [
                        'गाइडेड रिलैक्सेशन या प्रोग्रेसिव मसल रिलैक्सेशन',
                        'सोने से पहले चिंताओं को लिखना या जर्नलिंग'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'यदि अनिद्रा बनी रहे तो विशेषज्ञ से परामर्श लें',
                        'संरचित दैनिक दिनचर्या बनाए रखें',
                        'सभी उत्तेजक और देर रात की गतिविधियों से बचें'
                    ],
                    food: [
                        'हल्का, पोषक रात का भोजन लें',
                        'सोने से पहले गर्म तरल पदार्थ पिएँ',
                        'संपूर्ण रूप से प्रोसेस्ड, तला हुआ और कैफीनयुक्त भोजन न लें'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'पर्यवेक्षण में नींद सहायता के लिए आयुर्वेदिक जड़ी-बूटियाँ',
                        'शिरोधारा (गर्म तेल सिर की मालिश) गहरी विश्राम के लिए'
                    ],
                    homemade: [
                        'पेशेवर थेरेपी या काउंसलिंग का पालन करें',
                        'शाम को हल्की माइंडफुलनेस या योग अभ्यास'
                    ]
                }
            }
        }
    },
    od: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ନିୟମିତ ଘୁମ ସମୟ ରଖନ୍ତୁ',
                        'ସୋଇବା 1 ଘଣ୍ଟା ପୂର୍ବରୁ ସ୍କ୍ରିନ୍ ବ୍ୟବହାର ଏଡ଼ାନ୍ତୁ',
                        'ଦିନରେ ହଲୁକା ଶାରୀରିକ କାର୍ଯ୍ୟ କରନ୍ତୁ'
                    ],
                    food: [
                        'ରାତିରେ କ୍ୟାଫିନ୍ ଏବଂ ଭାରି ଖାଦ୍ୟ ଏଡ଼ାନ୍ତୁ',
                        'ଗରମ ଦୁଧ କିମ୍ବା ହର୍ବାଲ ଚା ସେବନ କରନ୍ତୁ',
                        'ଦିନ ଭରି ପାଣି ପିଉନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ଗରମ ଦୁଧରେ ଅଶ୍ୱଗନ୍ଧା ପାଉଡର୍',
                        'ବ୍ରାହ୍ମୀ (ଗୋତୁ କୋଲା) ଚା'
                    ],
                    homemade: [
                        'ସୋଇବା ପୂର୍ବରୁ ଗଭୀର ଶ୍ୱାସ କିମ୍ବା ଧ୍ୟାନ',
                        'ଶାନ୍ତ ସଙ୍ଗୀତ କିମ୍ବା ପ୍ରକୃତିର ଶବ୍ଦ ଶୁଣନ୍ତୁ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ସନ୍ଧ୍ୟାରେ ହଲୁକା ଯୋଗ କିମ୍ବା ସ୍ଟ୍ରେଚ୍',
                        'ଦିନରେ ନିଦ୍ରାରୁ ବଞ୍ଚନ୍ତୁ',
                        'ଶୋଇବା କକ୍ଷକୁ ଅନ୍ଧାର, ଠଣ୍ଡା ଏବଂ ଶାନ୍ତ ରଖନ୍ତୁ'
                    ],
                    food: [
                        'ହଲୁକା, ସହଜରେ ପଚିବା ଭୋଜନ ନିଅନ୍ତୁ',
                        'ସୋଇବା ପୂର୍ବରୁ ଆଲକୋହଲ୍ ଏବଂ ସୁଗର୍ ଏଡ଼ାନ୍ତୁ',
                        'ମ୍ୟାଗ୍ନେସିୟମ୍ ଧନ୍ୟ ଖାଦ୍ୟ ସେବନ କରନ୍ତୁ, ଯଥା ନଟ୍ସ ଏବଂ ବିଜ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ମନକୁ ସାନ୍ତ୍ବନା ପାଇଁ ଶଙ୍ଖପୁଷ୍ପୀ ଡିକୋକସନ୍',
                        'ଗରମ ଦୁଧରେ କେସର୍ (ସମୟ ସୀମିତ)'
                    ],
                    homemade: [
                        'ଗାଇଡେଡ୍ ରିଲାକ୍ସେସନ୍ କିମ୍ବା ପ୍ରୋଗ୍ରେସିଭ୍ ମସଲ୍ ରିଲାକ୍ସେସନ୍',
                        'ସୋଇବା ପୂର୍ବରୁ ଚିନ୍ତା ଲେଖନ କିମ୍ବା ଜର୍ନଲିଂ'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ଯଦି ଅନିଦ୍ରା ଜାରି ରହେ ତେବେ ସ୍ଲୀପ୍ ସ୍ପେସିଆଲିଷ୍ଟକୁ ଦେଖନ୍ତୁ',
                        'ଦୈନିକ ଦିନଚର୍ଯ୍ୟା ରଖନ୍ତୁ',
                        'ସମସ୍ତ ସ୍ଟିମ୍ୟୁଲାଣ୍ଟ ଏବଂ ରାତିର କାର୍ଯ୍ୟକଳାପ ଏଡ଼ାନ୍ତୁ'
                    ],
                    food: [
                        'ହଲୁକା, ପୋଷକ ଭୋଜନ ନିଅନ୍ତୁ',
                        'ସୋଇବା ପୂର୍ବରୁ ଗରମ ତରଳ ସେବନ କରନ୍ତୁ',
                        'ପ୍ରୋସେସ୍, ତେଲ ଏବଂ କ୍ୟାଫିନ୍ ଖାଦ୍ୟ ପୂର୍ଣ୍ଣ ଭାବରେ ଏଡ଼ାନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ପର୍ଯ୍ୟବେକ୍ଷଣ ଅଧୀନ ନିଦ୍ରା ସହାୟକ ଆୟୁର୍ବେଦିକ ଜଡିବୁଟି',
                        'ଶିରୋଧାରା (ଗରମ ତେଲ ମାସାଜ) ଗଭୀର ଆରାମ ପାଇଁ'
                    ],
                    homemade: [
                        'ପେଶେବର୍ଥୀ ଥେରାପି କିମ୍ବା କାଉନ୍ସେଲିଂ ପାଳନ କରନ୍ତୁ',
                        'ସନ୍ଧ୍ୟାରେ ହଳୁକା ମାଇଣ୍ଡଫୁଲନେସ୍ କିମ୍ବା ଯୋଗ'
                    ]
                }
            }
        }
    },
    sat: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ 1 ᱲᱟᱹᱱᱛᱮ ᱯᱚᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱡᱤᱡ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱟᱹᱱ ᱟᱹᱱ ᱯᱷᱚᱡᱟᱱ',
                        'ᱵᱨᱟᱦᱢᱤ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱰᱟᱹᱱᱤᱠ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱯᱟᱹᱱ ᱨᱮ ᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱥᱷᱟᱱᱠᱷᱯᱩᱥᱯᱤ ᱰᱤᱠᱚᱠᱥᱟᱱ ᱠᱚ ᱦᱟᱹᱱ ᱢᱮᱭᱟᱹᱱ',
                        'ᱪᱮᱥᱫᱚᱹᱱ ᱠᱚ ᱵᱟᱹᱱ ᱢᱤᱭᱟᱹᱱ'
                    ],
                    homemade: [
                        'ᱰᱟᱹᱱᱤᱠ ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱜᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱠᱚᱯᱚᱫ',
                        'ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱟᱹᱱ ᱚᱨᱯᱤ ᱠᱚᱯᱚᱫ',
                        'ᱶᱤᱨᱚᱫ ᱮᱹᱱ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱠᱟᱹᱱᱟ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ]
                }
            }
        }
    }
},
    Acne: {
    en: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'Maintain a regular skincare routine with gentle cleansing',
                        'Avoid touching or picking at the skin',
                        'Keep hair clean and away from the face'
                    ],
                    food: [
                        'Avoid excess sugar and processed foods',
                        'Include fresh fruits and vegetables',
                        'Drink plenty of water'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Neem leaves paste for topical application',
                        'Aloe vera gel for soothing skin'
                    ],
                    homemade: [
                        'Honey and turmeric mask',
                        'Regular face washing with mild cleanser'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'Use non-comedogenic skincare products',
                        'Avoid excessive sun exposure',
                        'Maintain good hygiene for pillowcases and towels'
                    ],
                    food: [
                        'Include omega-3 rich foods like flaxseed, walnuts, and fish',
                        'Limit dairy if it aggravates acne',
                        'Eat smaller, frequent, balanced meals'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Tulsi (Holy Basil) paste for acne-prone skin',
                        'Triphala herbal powder for internal cleansing'
                    ],
                    homemade: [
                        'Green tea face mask',
                        'Oatmeal and yogurt mask for soothing inflammation'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'Consult a dermatologist if acne persists',
                        'Avoid harsh scrubs or chemical treatments without advice',
                        'Maintain a structured skincare and hygiene routine'
                    ],
                    food: [
                        'Focus on easily digestible, nutrient-rich foods',
                        'Avoid fried, processed, and sugary foods',
                        'Stay well hydrated'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Ayurvedic medicines for skin support under supervision',
                        'Neem or turmeric packs for localized acne'
                    ],
                    homemade: [
                        'Gentle exfoliation with natural ingredients',
                        'Stress reduction techniques like yoga or meditation'
                    ]
                }
            }
        }
    },
    hi: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'नियमित सौंदर्य रूटीन बनाए रखें और हल्का क्लींजर इस्तेमाल करें',
                        'त्वचा को छूने या दबाने से बचें',
                        'बाल साफ़ रखें और चेहरे से दूर रखें'
                    ],
                    food: [
                        'अत्यधिक चीनी और प्रोसेस्ड फूड से बचें',
                        'ताज़े फल और सब्जियाँ शामिल करें',
                        'पर्याप्त पानी पिएँ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'नीम के पत्तों का लेप',
                        'एलोवेरा जेल से त्वचा को शांत करें'
                    ],
                    homemade: [
                        'शहद और हल्दी का मास्क',
                        'हल्के क्लींजर से नियमित चेहरे की सफाई'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'नॉन-कॉमेडोजेनिक उत्पादों का उपयोग करें',
                        'अत्यधिक धूप से बचें',
                        'तकिया और तौलिये साफ रखें'
                    ],
                    food: [
                        'ओमेगा-3 युक्त खाद्य पदार्थ लें जैसे अलसी, अखरोट, मछली',
                        'यदि दूध से समस्या बढ़ती है तो सीमित करें',
                        'छोटे, संतुलित भोजन लें'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'तुलसी का लेप',
                        'त्रिफला पाउडर आंतरिक शुद्धि के लिए'
                    ],
                    homemade: [
                        'ग्रीन टी फेस मास्क',
                        'ओटमील और योगर्ट मास्क सूजन कम करने के लिए'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'यदि पिंपल्स बने रहें तो त्वचा विशेषज्ञ से सलाह लें',
                        'सख्त स्क्रब या केमिकल ट्रीटमेंट से बचें',
                        'संरचित स्किनकेयर और हाइजीन रूटीन बनाए रखें'
                    ],
                    food: [
                        'सहज पचने वाले, पोषक तत्वों से भरपूर भोजन पर ध्यान दें',
                        'तला, प्रोसेस्ड और शुगर वाले खाद्य पदार्थ न लें',
                        'पर्याप्त पानी पिएँ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'पर्यवेक्षण में त्वचा सहायता के लिए आयुर्वेदिक दवाएँ',
                        'नीम या हल्दी का लेप'
                    ],
                    homemade: [
                        'प्राकृतिक सामग्री से हल्का एक्सफोलिएशन',
                        'योग या ध्यान जैसी तनाव कम करने की तकनीकें'
                    ]
                }
            }
        }
    },
    od: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ନିୟମିତ ସ୍କିନକେୟାର ରୁଟିନ୍ ବ୍ୟବହାର କରନ୍ତୁ',
                        'ତ୍ୱଚାକୁ ଛୁଇବା କିମ୍ବା ପିକିଂ କରିବାରୁ ବଞ୍ଚନ୍ତୁ',
                        'ଚୁଲିକୁ ପରିଷ୍କାର ଏବଂ ମୁହଁରୁ ଦୂର ରଖନ୍ତୁ'
                    ],
                    food: [
                        'ଅଧିକ ସୁଗର୍ ଏବଂ ପ୍ରୋସେସ୍ ଖାଦ୍ୟ ଏଡ଼ାନ୍ତୁ',
                        'ତାଜା ଫଳ ଏବଂ ସବୁଜ ସାଗ ଖାନ୍ତୁ',
                        'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଉନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ନୀମ ପତ୍ର ପେଷ୍ଟ',
                        'ଆଲୋଭେରା ଜେଲ୍'
                    ],
                    homemade: [
                        'ହନି ଏବଂ ହଳଦୀ ମାସ୍କ',
                        'ହଳୁକା କ୍ଲିନ୍ଜର୍ ସହିତ ନିୟମିତ ମୁହଁ ସଫା'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ନନ୍-କମେଡୋଜେନିକ୍ ପ୍ରୋଡକ୍ଟ ବ୍ୟବହାର କରନ୍ତୁ',
                        'ଅଧିକ ସୂର୍ଯ୍ୟରୋଷଣ ଏଡ଼ାନ୍ତୁ',
                        'ତକିଆ ଏବଂ ତୌଲିଆ ପରିଷ୍କାର ରଖନ୍ତୁ'
                    ],
                    food: [
                        'ଓମେଗା-3 ଧନ୍ୟ ଖାଦ୍ୟ ନିଅନ୍ତୁ, ଯଥା ଫ୍ଲାକସିଡ୍, ଓୱାଲନଟ୍, ମାଛ',
                        'ଦୁଧ ଯଦି ସମସ୍ୟା ବଢାଏ ତେବେ ସୀମିତ କରନ୍ତୁ',
                        'ଛୋଟ, ସନ୍ତୁଳିତ ଭୋଜନ ନିଅନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ତୁଲସୀ ପେଷ୍ଟ',
                        'ତ୍ରିଫଳା ପାଉଡର୍'
                    ],
                    homemade: [
                        'ଗ୍ରୀନ୍ ଟି ମାସ୍କ',
                        'ଓଟମିଲ୍ ଏବଂ ଯୋଗର୍ଟ ମାସ୍କ'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ଯଦି ପିମ୍ପଲ୍ସ ରହିଛି ତେବେ ଡର୍ମାଟୋଲୋଜିଷ୍ଟ ସହିତ ପରାମର୍ଶ କରନ୍ତୁ',
                        'ହାର୍ସ୍ ସ୍କ୍ରବ୍ କିମ୍ବା କେମିକାଲ୍ ଟ୍ରିଟମେଣ୍ଟ ଏଡ଼ାନ୍ତୁ',
                        'ସଂରଚିତ ସ୍କିନକେୟାର ଏବଂ ହାଇଜିନ୍ ରୁଟିନ୍ ରଖନ୍ତୁ'
                    ],
                    food: [
                        'ସହଜରେ ପଚିବା, ପୋଷକ ଖାଦ୍ୟ ନିଅନ୍ତୁ',
                        'ତେଲ, ପ୍ରୋସେସ୍ ଏବଂ ସୁଗର୍ ଖାଦ୍ୟ ଏଡ଼ାନ୍ତୁ',
                        'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଉନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ପର୍ଯ୍ୟବେକ୍ଷଣ ଅଧୀନ ଆୟୁର୍ବେଦିକ ଜଡିବୁଟି',
                        'ନୀମ କିମ୍ବା ହଳଦୀ ପେଷ୍ଟ'
                    ],
                    homemade: [
                        'ପ୍ରାକୃତିକ ଉପାଦାନ ସହିତ ହଳୁକା ଏକ୍ସଫୋଲିଏସନ୍',
                        'ଯୋଗ କିମ୍ବା ଧ୍ୟାନ ମାଧ୍ୟମରେ ଚିନ୍ତା କମ କରନ୍ତୁ'
                    ]
                }
            }
        }
    },
    sat: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱠᱚᱯᱚᱫ',
                        'ᱡᱤᱡ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱱᱤᱢ ᱠᱚ ᱯᱮᱥᱴ',
                        'ᱟᱞᱚᱣᱮᱨᱟ ᱡᱮᱞ'
                    ],
                    homemade: [
                        'ᱦᱟᱱᱤ ᱟᱹᱱ ᱦᱟᱞᱰᱤ ᱢᱟᱥᱠ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ᱱᱤᱱ-ᱠᱚᱢᱮᱰᱚᱡᱮᱱᱤᱠ ᱯᱨᱚᱰᱟᱠᱴ ᱵᱮᱭᱮᱫ',
                        'ᱟᱹᱱ ᱟᱞᱟᱹᱲ ᱟᱹᱱ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱚᱢᱮᱜᱟ-3 ᱤᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱴᱩᱞᱥᱤ ᱯᱮᱥᱴ',
                        'ᱴᱨᱤᱯᱟᱞᱟ ᱵᱟᱹᱣᱮᱫ'
                    ],
                    homemade: [
                        'ᱜᱮᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                        'ᱚᱴᱮᱢᱤᱞ ᱟᱹᱱ ᱭᱚᱜᱨᱛ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱠᱚᱯᱚᱫ',
                        'ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱟᱹᱱ ᱟᱹᱱ ᱚᱨᱯᱤ ᱠᱚᱯᱚᱫ',
                        'ᱱᱤᱢ ᱟᱹᱱ ᱦᱟᱞᱰᱤ ᱯᱮᱥᱴ'
                    ],
                    homemade: [
                        'ᱠᱟᱹᱱᱟ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ]
                }
            }
        }
    }
},

   'Hair Loss': {
    en: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'Avoid tight hairstyles that pull on hair',
                        'Minimize heat styling and chemical treatments',
                        'Maintain scalp hygiene'
                    ],
                    food: [
                        'Include protein-rich foods like eggs, nuts, and legumes',
                        'Eat foods rich in iron and zinc',
                        'Stay hydrated'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Bhringraj oil massage for hair growth',
                        'Amla (Indian Gooseberry) juice or paste'
                    ],
                    homemade: [
                        'Coconut oil scalp massage',
                        'Onion juice applied to scalp for 15–20 minutes'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'Avoid excessive brushing or combing',
                        'Use mild shampoos and conditioners',
                        'Protect hair from sun and pollution'
                    ],
                    food: [
                        'Include omega-3 rich foods like flaxseed, walnuts, and fish',
                        'Consume biotin-rich foods like eggs, nuts, and seeds',
                        'Limit processed and sugary foods'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Fenugreek seed paste applied to scalp',
                        'Ashwagandha for stress-related hair loss'
                    ],
                    homemade: [
                        'Aloe vera gel on scalp for hydration',
                        'Hair masks with yogurt and fenugreek'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'Consult a dermatologist or trichologist for persistent hair loss',
                        'Avoid harsh chemical treatments',
                        'Maintain a structured hair care routine'
                    ],
                    food: [
                        'Focus on nutrient-dense, easily digestible meals',
                        'Include leafy greens and fresh fruits',
                        'Avoid fried, processed, and sugary foods'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Ayurvedic hair tonics under supervision',
                        'Regular Bhringraj or Amla oil treatment'
                    ],
                    homemade: [
                        'Gentle scalp massage with natural oils',
                        'Stress reduction practices like yoga or meditation'
                    ]
                }
            }
        }
    },
    hi: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'बालों को खींचने वाले क hairstyle से बचें',
                        'हीट स्टाइलिंग और केमिकल ट्रीटमेंट कम करें',
                        'सिर की सफाई बनाए रखें'
                    ],
                    food: [
                        'प्रोटीन युक्त खाद्य पदार्थ जैसे अंडा, नट्स, दालें शामिल करें',
                        'लोहा और जिंक युक्त खाद्य पदार्थ लें',
                        'पर्याप्त पानी पिएँ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'भृंगराज तेल से मालिश',
                        'आंवला का जूस या लेप'
                    ],
                    homemade: [
                        'नारियल तेल से सिर की मालिश',
                        'प्याज का रस 15–20 मिनट के लिए लगाएँ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'अत्यधिक ब्रशिंग या कंघी से बचें',
                        'हल्के शैम्पू और कंडीशनर का उपयोग करें',
                        'बालों को सूरज और प्रदूषण से बचाएँ'
                    ],
                    food: [
                        'ओमेगा-3 युक्त खाद्य पदार्थ लें जैसे अलसी, अखरोट, मछली',
                        'बायोटिन युक्त खाद्य पदार्थ जैसे अंडा, नट्स, बीज',
                        'प्रोसेस्ड और शुगर वाले खाद्य पदार्थ सीमित करें'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'मेथी के बीज का पेस्ट',
                        'तनाव से होने वाले बाल झड़ने के लिए अश्वगंधा'
                    ],
                    homemade: [
                        'एलोवेरा जेल सिर पर',
                        'दही और मेथी से मास्क'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'लगातार बाल झड़ने पर त्वचा विशेषज्ञ से परामर्श लें',
                        'कठोर रासायनिक उपचार से बचें',
                        'संरचित बाल देखभाल रूटीन बनाए रखें'
                    ],
                    food: [
                        'पोषक और आसानी से पचने वाले भोजन लें',
                        'पत्तेदार सब्ज़ियाँ और ताज़े फल शामिल करें',
                        'तला, प्रोसेस्ड और शुगर वाले खाद्य पदार्थ न लें'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'पर्यवेक्षण में आयुर्वेदिक हेयर टॉनिक',
                        'नियमित भृंगराज या आंवला तेल उपचार'
                    ],
                    homemade: [
                        'प्राकृतिक तेल से हल्की सिर की मालिश',
                        'तनाव कम करने के लिए योग या ध्यान'
                    ]
                }
            }
        }
    },
    od: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ତାଣିବା ବାଳ କମ୍ କରନ୍ତୁ',
                        'ହିଟ୍ ସ୍ଟାଇଲିଙ୍ଗ୍ ଏବଂ କେମିକାଲ୍ ଟ୍ରିଟମେଣ୍ଟ କମ୍ କରନ୍ତୁ',
                        'ଶିର ସଫା ରଖନ୍ତୁ'
                    ],
                    food: [
                        'ପ୍ରୋଟିନ୍ ଧନ୍ୟ ଖାଦ୍ୟ ନିଅନ୍ତୁ, ଯଥା ଡିମ୍ବ, ନଟ୍ସ, ଡାଲ୍',
                        'ଆଇରନ୍ ଏବଂ ଜିଙ୍କ ଧନ୍ୟ ଖାଦ୍ୟ ନିଅନ୍ତୁ',
                        'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଉନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ଭୃଙ୍ଗରାଜ ତେଲ ମାସାଜ',
                        'ଆମ୍ଲା ରସ କିମ୍ବା ପେଷ୍ଟ'
                    ],
                    homemade: [
                        'ନାରିକେଳ ତେଲ ମାସାଜ',
                        'ପିଆଜ ରସ 15–20 ମିନିଟ୍'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ଅଧିକ କୋମ୍ବିଂ ବା ବ୍ରସିଂ ଏଡ଼ାନ୍ତୁ',
                        'ହଲୁକା ଶାମ୍ପୁ ଏବଂ କଣ୍ଡିସନର୍ ବ୍ୟବହାର କରନ୍ତୁ',
                        'ବାଳକୁ ସୂର୍ଯ୍ୟ ଏବଂ ପ୍ରଦୂଷଣରୁ ବଞ୍ଚାନ୍ତୁ'
                    ],
                    food: [
                        'ଓମେଗା-3 ଧନ୍ୟ ଖାଦ୍ୟ ନିଅନ୍ତୁ, ଯଥା ଫ୍ଲାକସିଡ୍, ଓୱାଲନଟ୍, ମାଛ',
                        'ବାୟୋଟିନ୍ ଧନ୍ୟ ଖାଦ୍ୟ ନିଅନ୍ତୁ, ଯଥା ଡିମ୍ବ, ନଟ୍ସ, ବିଜ',
                        'ପ୍ରୋସେସ୍ ଏବଂ ସୁଗର୍ ଖାଦ୍ୟ ସୀମିତ କରନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ମେଥି ବିଜ ଲେପ',
                        'ତଣାବ ସମ୍ବନ୍ଧୀୟ ବାଳ ଝରା ଲାଗି ଅଶ୍ୱଗନ୍ଧା'
                    ],
                    homemade: [
                        'ଏଲୋଭେରା ଜେଲ୍ ମାସାଜ',
                        'ଦହି ଏବଂ ମେଥି ମାସ୍କ'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ଯଦି ବାଳ ଝରା ଚାଲିଛି, ଡର୍ମାଟୋଲୋଜିଷ୍ଟ ସହିତ ପରାମର୍ଶ କରନ୍ତୁ',
                        'ହାର୍ସ୍ କେମିକାଲ୍ ଟ୍ରିଟମେଣ୍ଟ ଏଡ଼ାନ୍ତୁ',
                        'ସଂରଚିତ ବାଳ ଦେଖଭାଳ ରୁଟିନ୍ ରଖନ୍ତୁ'
                    ],
                    food: [
                        'ପୋଷକ ଏବଂ ସହଜରେ ପଚିବା ଭୋଜନ ନିଅନ୍ତୁ',
                        'ପତ୍ତାଦାର ସବୁଜ ସାଗ ଏବଂ ତାଜା ଫଳ ନିଅନ୍ତୁ',
                        'ତେଲ, ପ୍ରୋସେସ୍ ଏବଂ ସୁଗର୍ ଖାଦ୍ୟ ଏଡ଼ାନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ପର୍ଯ୍ୟବେକ୍ଷଣରେ ଆୟୁର୍ବେଦିକ ହେୟାର ଟୋନିକ୍',
                        'ନିୟମିତ ଭୃଙ୍ଗରାଜ କିମ୍ବା ଆମ୍ଲା ତେଲ'
                    ],
                    homemade: [
                        'ପ୍ରାକୃତିକ ତେଲ ସହିତ ହାଲୁକା ମାସାଜ',
                        'ତଣାବ କମାଇବା ପାଇଁ ଯୋଗ କିମ୍ବା ଧ୍ୟାନ'
                    ]
                }
            }
        }
    },
    sat: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱡᱤᱡ ᱠᱚᱯᱚᱫ',
                        'ᱚᱢᱚᱯᱮᱜ-3 ᱤᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱵᱷᱨᱤᱝᱨᱟᱡ ᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱᱞᱟ ᱡᱮᱞ ᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                        'ᱚᱱᱤᱡ ᱡᱮᱞ 15–20 ᱢᱤᱱᱤᱛ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ᱚᱯᱤᱱ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱚᱢᱮᱜ-3 ᱤᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                        'ᱵᱮᱭᱮᱫ ᱤᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                        'ᱠᱚᱯᱚᱫ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱯᱮᱱᱜᱮᱨᱮᱠ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱᱥᱣᱟᱜᱟᱹᱱᱫᱟ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱟᱞᱚᱣᱮᱨᱟ ᱡᱮᱞ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱟᱹᱱ ᱟᱹᱱ ᱚᱨᱯᱤ ᱠᱚᱯᱚᱫ',
                        'ᱵᱷᱨᱤᱝᱨᱟᱡ ᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱠᱟᱹᱱᱟ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ]
                }
            }
        }
    }
},

Allergies: {
    en: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'Avoid known allergens like dust, pollen, or pet dander',
                        'Keep your living space clean and ventilated',
                        'Wash hands frequently and avoid touching your face'
                    ],
                    food: [
                        'Identify and avoid foods that trigger allergic reactions',
                        'Eat fresh fruits and vegetables rich in antioxidants',
                        'Stay hydrated'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Tulsi (Holy Basil) tea for respiratory comfort',
                        'Triphala powder for detoxification'
                    ],
                    homemade: [
                        'Saline nasal rinse for nasal allergies',
                        'Honey from local sources to help with mild seasonal allergies'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'Use air purifiers to reduce allergens indoors',
                        'Avoid outdoor exposure during high pollen days',
                        'Wear masks if necessary in dusty environments'
                    ],
                    food: [
                        'Include anti-inflammatory foods like turmeric and ginger',
                        'Eat probiotic-rich foods like yogurt to support immunity',
                        'Avoid processed, fried, and sugary foods'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Sitopaladi churna for mild respiratory allergies',
                        'Neem juice for internal detoxification'
                    ],
                    homemade: [
                        'Steam inhalation with eucalyptus or mint',
                        'Cold compress for skin rashes or hives'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'Consult an allergist for persistent or severe allergies',
                        'Avoid all known triggers strictly',
                        'Maintain a structured environment and hygiene routine'
                    ],
                    food: [
                        'Focus on easily digestible, nutrient-rich meals',
                        'Avoid all suspected allergenic foods until tested',
                        'Stay well hydrated'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Ayurvedic herbs and formulations under supervision',
                        'Regular detoxification therapies like Panchakarma if advised'
                    ],
                    homemade: [
                        'Gentle cleansing and moisturizing for skin reactions',
                        'Stress reduction practices like yoga or meditation'
                    ]
                }
            }
        }
    },
    hi: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'जानकारी वाले एलर्जी कारकों से बचें, जैसे धूल, पराग, पालतू जानवर',
                        'घर को साफ़ और हवादार रखें',
                        'हाथों को बार-बार धोएँ और चेहरे को छूने से बचें'
                    ],
                    food: [
                        'ऐसे खाद्य पदार्थों से बचें जो एलर्जी ट्रिगर करते हैं',
                        'ताज़े फल और सब्ज़ियाँ खाएँ',
                        'पर्याप्त पानी पिएँ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'तुलसी की चाय',
                        'त्रिफला पाउडर'
                    ],
                    homemade: [
                        'सलाइन नेज़ल रिन्स',
                        'स्थानीय शहद का सेवन'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'घर में एयर प्यूरीफायर का इस्तेमाल करें',
                        'पौधों के पराग वाले दिनों में बाहर जाने से बचें',
                        'धूल वाले स्थानों में मास्क पहनें'
                    ],
                    food: [
                        'हल्दी और अदरक जैसे सूजन-रोधी खाद्य पदार्थ शामिल करें',
                        'दही जैसे प्रोबायोटिक खाद्य पदार्थ खाएँ',
                        'प्रोसेस्ड, तले और मीठे खाद्य पदार्थ कम करें'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'सितोपलादी चूर्ण',
                        'नीम का रस'
                    ],
                    homemade: [
                        'यूकेलिप्टस या पुदीना की भाप',
                        'ठंडा सेक त्वचा की एलर्जी के लिए'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'लगातार या गंभीर एलर्जी होने पर एलर्जी विशेषज्ञ से सलाह लें',
                        'सभी ज्ञात ट्रिगर्स से बचें',
                        'संरचित वातावरण और सफाई बनाए रखें'
                    ],
                    food: [
                        'पोषक और आसानी से पचने वाले भोजन खाएँ',
                        'संभावित एलर्जेनिक खाद्य पदार्थों से बचें',
                        'पर्याप्त पानी पिएँ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'पर्यवेक्षण में आयुर्वेदिक जड़ी-बूटियाँ और उपचार',
                        'यदि सलाह दी जाए तो पंचकर्म जैसी डिटॉक्स थेरेपी'
                    ],
                    homemade: [
                        'त्वचा की एलर्जी के लिए हल्का सफाई और मॉइस्चराइजिंग',
                        'तनाव कम करने के लिए योग या ध्यान'
                    ]
                }
            }
        }
    },
    od: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ପରିଚିତ ଅଲର୍ଜିକ୍ କାରକୁ ଏଡ଼ାନ୍ତୁ, ଯଥା ଧୁଳି, ପୋଲେନ୍, ପ୍ରାଣୀ',
                        'ଘର ପରିଷ୍କାର ଏବଂ ବିଶ୍ୱାସନୀୟ ରଖନ୍ତୁ',
                        'ହାତ ବାରମ୍ବାର ଧୋଇବେ ଏବଂ ମୁହଁ ଛୁଇବାରୁ ବଞ୍ଚନ୍ତୁ'
                    ],
                    food: [
                        'ଯେଉଁ ଖାଦ୍ୟ ଅଲର୍ଜି ହୋଇପାରେ, ସେଗୁଡିକୁ ଏଡ଼ାନ୍ତୁ',
                        'ତାଜା ଫଳ ଏବଂ ସବୁଜ ସାଗ ଖାନ୍ତୁ',
                        'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଉନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ତୁଳସୀ ଚା',
                        'ତ୍ରିଫଳା ପାଉଡର୍'
                    ],
                    homemade: [
                        'ସାଲାଇନ୍ ନାସାଲ୍ ରିନ୍ସ',
                        'ସ୍ଥାନୀୟ ମଧୁ ଖାଇବା'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ଇଣ୍ଡୋର୍ସ୍ ଆଲର୍ଜି ହ୍ରାସ କରିବା ପାଇଁ ଏୟାର୍ ପ୍ୟୁରିଫାୟର୍ ବ୍ୟବହାର କରନ୍ତୁ',
                        'ପୋଲେନ୍ ଦିନରେ ବାହାରେ ଯିବା ଏଡ଼ାନ୍ତୁ',
                        'ଧୁଳି ଥିବା ସ୍ଥାନରେ ମାସ୍କ ପିନ୍ଧନ୍ତୁ'
                    ],
                    food: [
                        'ହଳଦୀ ଏବଂ ଆଦା ଧନ୍ୟ ସୂଜନ-ରୋଧୀ ଖାଦ୍ୟ ନିଅନ୍ତୁ',
                        'ଦହି ଭଳି ପ୍ରୋବାୟୋଟିକ୍ ଖାଦ୍ୟ ଖାନ୍ତୁ',
                        'ପ୍ରୋସେସ୍, ତେଲ ଏବଂ ସୁଗର୍ ଖାଦ୍ୟ ସୀମିତ କରନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ସିତୋପଲାଦି ଚୁର୍ଣ୍ଣ',
                        'ନୀମ୍ ରସ'
                    ],
                    homemade: [
                        'ୟୁକାଲିପ୍ଟସ୍ କିମ୍ବା ପୁଦୀନା ସହିତ ଭାପ',
                        'ଚମଡ଼ି ର୍ୟାଶ୍ କିମ୍ବା ହାଇଭ୍ସ ପାଇଁ କୋଲ୍ଡ୍ କମ୍ପ୍ରେସ୍'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ସଂପୂର୍ଣ୍ଣ କିମ୍ବା ଗମ୍ଭୀର ଅଲର୍ଜି ହେଲେ ଏଲର୍ଜିଷ୍ଟ ସହିତ ପରାମର୍ଶ କରନ୍ତୁ',
                        'ସମସ୍ତ ପରିଚିତ ଟ୍ରିଗର୍ସ ଏଡ଼ାନ୍ତୁ',
                        'ସଂରଚିତ ପରିବେଶ ଏବଂ ସଫାଇ ରଖନ୍ତୁ'
                    ],
                    food: [
                        'ପୋଷକ ଏବଂ ସହଜରେ ପଚିବା ଭୋଜନ ନିଅନ୍ତୁ',
                        'ସମ୍ଭାବ୍ୟ ଏଲର୍ଜେନ୍ ଖାଦ୍ୟ ଏଡ଼ାନ୍ତୁ',
                        'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଉନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ପର୍ଯ୍ୟବେକ୍ଷଣରେ ଆୟୁର୍ବେଦିକ ଜଡିବୁଟି ଏବଂ ଚିକିତ୍ସା',
                        'ଆବଶ୍ୟକ ହେଲେ ପଞ୍ଚକର୍ମ ଡିଟକ୍ସ ଥେରାପୀ'
                    ],
                    homemade: [
                        'ତ୍ୱଚା ପ୍ରତିକ୍ରିୟା ପାଇଁ ହାଲୁକା ସଫାଇ ଏବଂ ମଏସ୍ଚରାଇଜିଂ',
                        'ତଣାବ କମାଇବା ପାଇଁ ଯୋଗ କିମ୍ବା ଧ୍ୟାନ'
                    ]
                }
            }
        }
    },
    sat: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ᱚᱞᱟᱨᱡᱤ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱦᱮᱨᱚ ᱯᱚᱞᱮᱱ ᱠᱚᱯᱚᱫ',
                        'ᱦᱚᱱ ᱠᱚᱯᱚᱫ ᱦᱮᱨᱚ',
                        'ᱦᱚᱱ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱚᱞᱟᱨᱡᱤ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱦᱮᱨᱚ',
                        'ᱡᱤᱡ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱴᱩᱞᱥᱤ ᱠᱚ ᱡᱮᱭᱟᱹᱱ',
                        'ᱛᱨᱤᱯᱟᱞᱟ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱥᱟᱞᱟᱭᱤᱱ ᱱᱟᱥᱟᱞ ᱨᱤᱱᱥ',
                        'ᱦᱚᱱ ᱮᱹᱱ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱱᱟᱞᱤ ᱨᱮ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ᱟᱹᱱ ᱚᱨᱯᱤ ᱠᱚᱯᱚᱫ ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ',
                        'ᱯᱚᱞᱮᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ ᱦᱮᱨᱚ',
                        'ᱦᱚᱱ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱦᱟᱞᱰᱤ ᱟᱹᱱ ᱟᱫᱟ ᱠᱚᱯᱚᱫ',
                        'ᱰᱟᱹᱱᱤ ᱠᱚᱯᱚᱫ',
                        'ᱠᱚᱯᱚᱫ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱥᱤᱛᱚᱯᱟᱞᱟᱫᱤ ᱠᱚᱯᱚᱫ',
                        'ᱱᱤᱮᱢ ᱡᱮᱭᱟᱹᱱ'
                    ],
                    homemade: [
                        'ᱤᱱᱟᱞ ᱡᱮᱭᱟᱹᱱ',
                        'ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ᱥᱚᱹᱱ ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱚᱨᱯᱤ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱚᱨᱯᱤ ᱠᱚᱯᱚᱫ',
                        'ᱦᱚᱱ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                        'ᱚᱢᱮᱜ-3 ᱤᱭᱟᱹᱱ ᱠᱚᱯᱚᱫ',
                        'ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱯᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱟᱹᱱ ᱟᱹᱱ ᱚᱨᱯᱤ ᱠᱚᱯᱚᱫ',
                        'ᱯᱚᱞᱮᱱ ᱟᱹᱱ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱦᱚᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ'
                    ]
                }
            }
        }
    }
},
'Back Pain': {
    en: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'Maintain correct posture while sitting and standing',
                        'Avoid lifting heavy objects',
                        'Take short breaks to stretch during long periods of sitting'
                    ],
                    food: [
                        'Eat calcium and vitamin D-rich foods',
                        'Stay hydrated',
                        'Include anti-inflammatory foods like turmeric and ginger'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Ashwagandha or Shallaki (Boswellia) supplements for joint support',
                        'Abhyanga (oil massage) with medicated oils'
                    ],
                    homemade: [
                        'Gentle stretching exercises',
                        'Apply warm compress to affected area'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'Practice low-impact exercises like swimming or walking',
                        'Avoid prolonged standing or sitting',
                        'Maintain a structured daily activity routine'
                    ],
                    food: [
                        'Eat anti-inflammatory foods like leafy greens, berries, and fatty fish',
                        'Avoid processed foods and excessive sugar',
                        'Include magnesium-rich foods like nuts and seeds'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Ksheerabala oil massage for back support',
                        'Herbal decoctions for pain and inflammation'
                    ],
                    homemade: [
                        'Yoga poses for back flexibility and strength',
                        'Warm Epsom salt soak for relaxation'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'Consult a doctor or physiotherapist if pain persists',
                        'Avoid strenuous activities',
                        'Follow a structured daily routine with proper posture'
                    ],
                    food: [
                        'Focus on nutrient-dense, easily digestible meals',
                        'Avoid alcohol, caffeine, and processed foods',
                        'Stay well hydrated'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Panchakarma therapies under supervision',
                        'Herbal formulations for pain relief'
                    ],
                    homemade: [
                        'Physical therapy sessions',
                        'Gentle yoga, Tai Chi, or meditation for pain management'
                    ]
                }
            }
        }
    },
    hi: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'सही मुद्रा में बैठें और खड़े रहें',
                        'भारी वस्तुएँ उठाने से बचें',
                        'लंबे समय तक बैठने पर हल्के स्ट्रेच करें'
                    ],
                    food: [
                        'कैल्शियम और विटामिन डी युक्त खाद्य पदार्थ खाएँ',
                        'पर्याप्त पानी पिएँ',
                        'हल्दी और अदरक जैसे सूजन-रोधी खाद्य पदार्थ शामिल करें'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'अश्वगंधा या शलकी (बोस्वेलिया) सप्लीमेंट्स',
                        'मेडिकेटेड तेल के साथ अभ्यंग मालिश'
                    ],
                    homemade: [
                        'हल्के स्ट्रेचिंग अभ्यास',
                        'पीड़ित हिस्से पर गर्म सिकाई'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'स्विमिंग या वॉकिंग जैसी हल्की एक्सरसाइज करें',
                        'लंबे समय तक खड़े या बैठे रहने से बचें',
                        'दैनिक गतिविधियों में संरचना बनाए रखें'
                    ],
                    food: [
                        'पत्तेदार सब्जियाँ, बेरीज और फैटी फिश जैसे सूजन-रोधी भोजन लें',
                        'प्रोसेस्ड और अधिक शक्कर वाले भोजन से बचें',
                        'नट्स और बीज जैसे मैग्नीशियम युक्त खाद्य पदार्थ शामिल करें'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'क्षीरबाला तेल मालिश',
                        'दर्द और सूजन के लिए हर्बल डिकॉक्सन'
                    ],
                    homemade: [
                        'पीठ की लचीलापन और शक्ति के लिए योग',
                        'आराम के लिए गर्म ईप्सम सॉल्ट सोक'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'दर्द लगातार रहने पर डॉक्टर या फिजियोथेरेपिस्ट से सलाह लें',
                        'कठिन गतिविधियों से बचें',
                        'सही मुद्रा के साथ संरचित दिनचर्या अपनाएँ'
                    ],
                    food: [
                        'पोषक और आसानी से पचने वाले भोजन खाएँ',
                        'शराब, कैफीन और प्रोसेस्ड फूड से बचें',
                        'पर्याप्त पानी पिएँ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'पर्यवेक्षण में पंचकर्म थेरेपी',
                        'दर्द राहत के लिए हर्बल फॉर्मूलेशन'
                    ],
                    homemade: [
                        'फिजियोथेरेपी सत्र',
                        'दर्द प्रबंधन के लिए हल्का योग, ताई ची या ध्यान'
                    ]
                }
            }
        }
    },
    od: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ଠିକ୍ ପୋଷ୍ଚର୍ ରଖନ୍ତୁ',
                        'ଭାରୀ ବସ୍ତୁ ଉଠାଇବା ଏଡ଼ାନ୍ତୁ',
                        'ଦୀର୍ଘ ସମୟ ବସିବା ସମୟରେ ହାଲୁକା ଷ୍ଟ୍ରେଚ୍ କରନ୍ତୁ'
                    ],
                    food: [
                        'କ୍ୟାଲସିୟମ୍ ଏବଂ ଭିଟାମିନ୍ D ଧନ୍ୟ ଖାଦ୍ୟ ଖାନ୍ତୁ',
                        'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଉନ୍ତୁ',
                        'ହଳଦୀ ଏବଂ ଆଦା ସହିତ ଖାଦ୍ୟ ନିଅନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ଅଶ୍ୱଗନ୍ଧା କିମ୍ବା ଶଳକୀ ସପ୍ଲିମେଣ୍ଟ',
                        'ଆୟୁର୍ବେଦିକ ତେଲ ସହିତ ଅଭ୍ୟଙ୍ଗ ମାସାଜ'
                    ],
                    homemade: [
                        'ହାଲୁକା ଷ୍ଟ୍ରେଚ୍ ଅଭ୍ୟାସ',
                        'ଗରମ ସିକାଇ ପ୍ରୟୋଗ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ହାଲୁକା ଅଭ୍ୟାସ, ଯଥା ସ୍ୱିମିଂ କିମ୍ବା ହାଟିବା',
                        'ଦୀର୍ଘ ସମୟ ଉଭୟ ରହିବା କିମ୍ବା ବସିବା ଏଡ଼ାନ୍ତୁ',
                        'ଦୈନିକ କାର୍ଯ୍ୟରେ ଗଠିତ ଧାରା ରଖନ୍ତୁ'
                    ],
                    food: [
                        'ପତ୍ତା ଶାଗ, ବେରୀ ଏବଂ ଫ୍ୟାଟି ଫିଶ୍ ସହିତ ସୂଜନ-ରୋଧୀ ଖାଦ୍ୟ ନିଅନ୍ତୁ',
                        'ପ୍ରୋସେସ୍ ଏବଂ ଅଧିକ ସୁଗର୍ ଖାଦ୍ୟ ଏଡ଼ାନ୍ତୁ',
                        'ନଟ୍ ଏବଂ ବୀଜ ସହିତ ମ୍ୟାଗ୍ନେସିୟମ୍ ଧନ୍ୟ ଖାଦ୍ୟ ନିଅନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'କ୍ଷୀରବଳା ତେଲ ମାସାଜ',
                        'ବେଦନା ଏବଂ ସୂଜନ ପାଇଁ ହର୍ବଲ୍ ଡିକଅକ୍ସନ୍'
                    ],
                    homemade: [
                        'ପିଠର ଲଚୀଳାପନ ଏବଂ ଶକ୍ତି ପାଇଁ ଯୋଗ',
                        'ଗରମ ଏପ୍ସମ୍ ସଲ୍ଟ୍ ନିହାରଣ'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ବେଦନା ଧାର୍ଯ୍ୟ ହେଲେ ଡାକ୍ତର କିମ୍ବା ଫିଜିଓଥେରାପିସ୍ଟ ସହିତ ପରାମର୍ଶ କରନ୍ତୁ',
                        'କଠିନ କାର୍ଯ୍ୟ ଏଡ଼ାନ୍ତୁ',
                        'ଠିକ୍ ପୋଷ୍ଚର୍ ସହିତ ଗଠିତ ଦୈନିକ ଦିନଚର୍ଯ୍ୟା ଅନୁସରଣ କରନ୍ତୁ'
                    ],
                    food: [
                        'ପୋଷକ ଏବଂ ସହଜରେ ପଚିବା ଭୋଜନ ନିଅନ୍ତୁ',
                        'ଆଲକୋହଲ୍, କ୍ୟାଫିନ୍ ଏବଂ ପ୍ରୋସେସ୍ ଖାଦ୍ୟ ଏଡ଼ାନ୍ତୁ',
                        'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଉନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ପଞ୍ଚକର୍ମ ଥେରାପୀ ନିୟମିତ ପରିବେକ୍ଷଣରେ',
                        'ବେଦନା ନିମିତ୍ତ ହର୍ବଲ୍ ଫର୍ମୁଲେସନ୍'
                    ],
                    homemade: [
                        'ଫିଜିଓଥେରାପି ସେସନ୍',
                        'ଦର୍ଦ୍ଦ ନିୟନ୍ତ୍ରଣ ପାଇଁ ହାଲୁକା ଯୋଗ କିମ୍ବା ଧ୍ୟାନ'
                    ]
                }
            }
        }
    },
    sat: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ᱵᱟᱹᱲᱛᱤᱭ ᱠᱚᱯᱚᱫ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                        'ᱯᱚᱞᱮᱱ ᱟᱹᱱ ᱠᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                        'ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱡᱤᱡ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ',
                        'ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱟᱹᱱᱠᱚ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱᱟᱹᱲ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ᱦᱟᱹᱲᱛᱤᱭ ᱠᱚᱯᱚᱫ',
                        'ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ',
                        'ᱠᱚᱯᱚᱫ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱡᱮᱞ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱠᱨᱮᱨᱟᱢ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱᱟ ᱡᱮᱞ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱟᱹᱱᱞ ᱡᱮᱞ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ᱚᱨᱯᱤ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱟᱹᱱ ᱚᱨᱯᱤ ᱠᱚᱯᱚᱫ',
                        'ᱯᱚᱞᱮᱱ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ'
                    ]
                }
            }
        }
    }
},
Fatigue: {
    en: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'Take short breaks during work or study',
                        'Engage in light exercise like walking or stretching',
                        'Maintain a regular sleep schedule'
                    ],
                    food: [
                        'Eat balanced meals with fruits and vegetables',
                        'Stay hydrated',
                        'Limit caffeine and sugar intake'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Ashwagandha or Brahmi supplements for energy support',
                        'Chyawanprash in moderation'
                    ],
                    homemade: [
                        'Practice deep-breathing exercises or meditation',
                        'Take short naps if needed'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'Engage in moderate exercise like yoga or swimming',
                        'Avoid overexertion and stress',
                        'Maintain proper posture and ergonomic setup'
                    ],
                    food: [
                        'Include protein-rich foods like eggs, lentils, and nuts',
                        'Eat small, frequent meals',
                        'Include iron-rich foods like spinach and beans'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Herbal decoctions for vitality under supervision',
                        'Abhyanga (oil massage) for relaxation and energy'
                    ],
                    homemade: [
                        'Meditation or guided relaxation exercises',
                        'Engage in hobbies and outdoor activities'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'Consult a doctor if fatigue persists',
                        'Avoid strenuous activities',
                        'Follow a structured daily routine'
                    ],
                    food: [
                        'Focus on nutrient-dense and easily digestible meals',
                        'Avoid processed and junk foods',
                        'Stay well hydrated'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'Panchakarma detox therapies under supervision',
                        'Ayurvedic herbal supplements for energy'
                    ],
                    homemade: [
                        'Therapy sessions if fatigue is stress-related',
                        'Gentle yoga, Tai Chi, or meditation for energy restoration'
                    ]
                }
            }
        }
    },
    hi: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'काम या अध्ययन के दौरान छोटे-छोटे ब्रेक लें',
                        'हल्की एक्सरसाइज करें, जैसे चलना या स्ट्रेचिंग',
                        'नियमित नींद का पालन करें'
                    ],
                    food: [
                        'फल और सब्जियों से भरपूर संतुलित भोजन करें',
                        'पर्याप्त पानी पिएँ',
                        'कैफीन और शक्कर की मात्रा सीमित करें'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'अश्वगंधा या ब्राह्मी सप्लीमेंट्स',
                        'सावधानी से च्यवनप्राश'
                    ],
                    homemade: [
                        'गहरी साँस लेने या ध्यान का अभ्यास करें',
                        'ज़रूरत पड़ने पर छोटे झपकी लें'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'योग या स्विमिंग जैसी मध्यम एक्सरसाइज करें',
                        'अत्यधिक परिश्रम और तनाव से बचें',
                        'सही मुद्रा और एर्गोनॉमिक सेटअप बनाए रखें'
                    ],
                    food: [
                        'अंडे, दाल और नट्स जैसे प्रोटीन युक्त भोजन लें',
                        'छोटे और बार-बार भोजन करें',
                        'पालक और बीन्स जैसे आयरन युक्त भोजन शामिल करें'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'शक्तिवर्धक हर्बल डिकॉक्सन, पर्यवेक्षण में',
                        'आराम और ऊर्जा के लिए अभ्यंग (तेल मालिश)'
                    ],
                    homemade: [
                        'ध्यान या गाइडेड रिलैक्सेशन अभ्यास करें',
                        'शौक या बाहरी गतिविधियों में भाग लें'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'यदि थकान बनी रहती है तो डॉक्टर से सलाह लें',
                        'कठिन गतिविधियों से बचें',
                        'संरचित दिनचर्या का पालन करें'
                    ],
                    food: [
                        'पोषक और आसानी से पचने वाला भोजन खाएँ',
                        'प्रोसेस्ड और जंक फूड से बचें',
                        'पर्याप्त पानी पिएँ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'पर्यवेक्षण में पंचकर्म डिटॉक्स थेरेपी',
                        'ऊर्जा के लिए आयुर्वेदिक हर्बल सप्लीमेंट्स'
                    ],
                    homemade: [
                        'यदि थकान तनाव से संबंधित है तो थेरेपी सत्र',
                        'ऊर्जा बहाली के लिए हल्का योग, ताई ची या ध्यान'
                    ]
                }
            }
        }
    },
    od: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'କାମ କିମ୍ବା ଅଧ୍ୟୟନ ସମୟରେ ସଂକ୍ଷିପ୍ତ ବିରାମ ନିଅନ୍ତୁ',
                        'ହାଲୁକା ଅଭ୍ୟାସ କରନ୍ତୁ, ଯଥା ହାଟିବା କିମ୍ବା ସ୍ଟ୍ରେଚ୍ କରିବା',
                        'ନିୟମିତ ଶୋଇବା ସମୟ ରଖନ୍ତୁ'
                    ],
                    food: [
                        'ଫଳ ଏବଂ ସବୁଜ ସାଗ ସହିତ ସନ୍ତୁଳିତ ଭୋଜନ',
                        'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଉନ୍ତୁ',
                        'କ୍ୟାଫିନ୍ ଏବଂ ଚିନି ହ୍ରାସ କରନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ଅଶ୍ୱଗନ୍ଧା କିମ୍ବା ବ୍ରାହ୍ମୀ ସପ୍ଲିମେଣ୍ଟ',
                        'ସାବଧାନ ଭାବରେ ଚ୍ୟବନପ୍ରାସ'
                    ],
                    homemade: [
                        'ଗଭୀର ଶ୍ୱାସ କିମ୍ବା ଧ୍ୟାନ',
                        'ଆବଶ୍ୟକତା ଅନୁସାରେ ଛୋଟ ଶିର୍ଷକାଳ ନିଅନ୍ତୁ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ମଧ୍ୟମ ଅଭ୍ୟାସ, ଯଥା ଯୋଗ କିମ୍ବା ସ୍ୱିମିଂ',
                        'ଅତିରିକ୍ତ କ୍ରିୟା କିମ୍ବା ତଣାବ ଏଡ଼ାନ୍ତୁ',
                        'ଠିକ୍ ପୋଷ୍ଚର୍ ଏବଂ ଏର୍ଗୋନୋମିକ୍ ସେଟଅପ୍ ରଖନ୍ତୁ'
                    ],
                    food: [
                        'ଅଣ୍ଡା, ଡାଲ୍ ଏବଂ ନଟ୍ସ ଯୋଗ ପ୍ରୋଟିନ୍ ଖାଦ୍ୟ',
                        'ଛୋଟ ଏବଂ ବାରମ୍ବାର ଭୋଜନ',
                        'ପାଳଙ୍କ ଏବଂ ବିନ୍ସ ଯୋଗ ଆୟରନ୍ ଖାଦ୍ୟ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ଶକ୍ତି ବୃଦ୍ଧି ପାଇଁ ହର୍ବଲ୍ ଡିକଅକ୍ସନ୍',
                        'ଆବଶ୍ୟକତା ଅନୁସାରେ ଅଭ୍ୟଙ୍ଗ ମାସାଜ'
                    ],
                    homemade: [
                        'ଧ୍ୟାନ କିମ୍ବା ଗାଇଡେଡ୍ ରିଲାକ୍ସେସନ୍',
                        'ସୃଜନାତ୍ମକ କାର୍ଯ୍ୟ କିମ୍ବା ବାହାରୁ ଗତିବିଧି'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ଥକାନ ଥିଲେ ଡାକ୍ତର ସହିତ ପରାମର୍ଶ କରନ୍ତୁ',
                        'କଠିନ କାର୍ଯ୍ୟ ଏଡ଼ାନ୍ତୁ',
                        'ସଂରଚିତ ଦୈନିକ ଦିନଚର୍ଯ୍ୟା ଅନୁସରଣ କରନ୍ତୁ'
                    ],
                    food: [
                        'ପୋଷକ ଏବଂ ସହଜରେ ପଚିବା ଭୋଜନ',
                        'ପ୍ରୋସେସ୍ ଏବଂ ଜଙ୍କ ଖାଦ୍ୟ ଏଡ଼ାନ୍ତୁ',
                        'ପର୍ଯ୍ୟାପ୍ତ ପାଣି ପିଉନ୍ତୁ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ପଞ୍ଚକର୍ମ ଡିଟକ୍ସ ଥେରାପି',
                        'ଆୟୁର୍ବେଦିକ ହର୍ବଲ୍ ସପ୍ଲିମେଣ୍ଟ'
                    ],
                    homemade: [
                        'ଥେରାପି ସେସନ୍',
                        'ହାଲୁକା ଯୋଗ, ତାଇ ଚି କିମ୍ବା ଧ୍ୟାନ'
                    ]
                }
            }
        }
    },
    sat: {
        stages: {
            stage1: {
                constraints: {
                    physical: [
                        'ᱟᱹᱱ ᱥᱟᱱᱛᱤᱭ ᱠᱚᱯᱚᱫ',
                        'ᱦᱚᱱ ᱠᱚᱯᱚᱫ ᱡᱟᱹᱢ',
                        'ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱡᱤᱡ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ',
                        'ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱟᱹᱱᱠᱚ ᱠᱚᱯᱚᱫ',
                        'ᱛᱨᱤᱯᱟᱞᱟ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage2: {
                constraints: {
                    physical: [
                        'ᱦᱟᱹᱲᱛᱤᱭ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ',
                        'ᱠᱚᱯᱚᱫ ᱵᱮᱞᱮ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱡᱮᱞ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱥᱤᱛᱚᱯᱟᱞᱟᱫᱤ ᱠᱚᱯᱚᱫ',
                        'ᱱᱤᱮᱢ ᱡᱮᱭᱟᱹᱱ'
                    ],
                    homemade: [
                        'ᱤᱱᱟᱞ ᱡᱮᱭᱟᱹᱱ',
                        'ᱠᱚᱯᱚᱫ ᱟᱹᱱ ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ]
                }
            },
            stage3: {
                constraints: {
                    physical: [
                        'ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱵᱮᱭᱮᱫ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ'
                    ],
                    food: [
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱟᱹᱱ ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ'
                    ]
                },
                remedies: {
                    ayurvedic: [
                        'ᱟᱹᱱ ᱚᱨᱯᱤ ᱠᱚᱯᱚᱫ',
                        'ᱯᱚᱞᱮᱱ ᱠᱚᱯᱚᱫ'
                    ],
                    homemade: [
                        'ᱡᱟᱹᱢ ᱠᱚᱯᱚᱫ',
                        'ᱦᱮᱨᱚ ᱠᱚᱯᱚᱫ'
                    ]
                }
            }
        }
    }
}


};


// Function to get remedies & constraints
function getHealthInfo(condition, lang = 'en', stage = 'stage1') {
    const cond = healthData[condition];
    if (!cond) return `Condition "${condition}" not found.`;
    const langData = cond[lang];
    if (!langData) return `Language "${lang}" not supported for ${condition}.`;
    const stageData = langData.stages[stage];
    if (!stageData) return `Stage "${stage}" not found for ${condition} in ${lang}.`;
    return stageData;
};

// Example usage
console.log(getHealthInfo('Diabetes', 'od', 'stage2'));
console.log(getHealthInfo('Diabetes', 'sat', 'stage1'));

    
    
    
    
    
function changeLanguage(lang) {
    selectedLanguage = lang;
    updateStageTexts();
    updateOptionTexts();
}
    
    
    
    
    

// -----------------------------
// Initialize enhanced app
// -----------------------------
function init() {
    initParticles();
    initNeuralNetwork();
    initFloatingHearts();
    setupEventListeners();
    setupVoiceRecognition();
    setupAIChat();
    updateHealthMetrics();
    updateStatusIndicator('AI Health Assistant Ready');
    generateUserId();
    updateStageTexts();
    updateOptionTexts();

    document.addEventListener('click', function() {
        initAudioContext();
    }, { once: true });
}

init();


function generateUserId() {
    if (typeof(Storage) !== "undefined") {
        currentUserId = localStorage.getItem('healthwise_user_id');
        if (!currentUserId) {
            currentUserId = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
            localStorage.setItem('healthwise_user_id', currentUserId);
        }
    } else {
        currentUserId = 'user_' + Date.now();
    }
}

function initAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

// -----------------------------
// Particles and UI Effects
// -----------------------------
function initParticles() {
    if (!particlesEnabled) return;

    const createParticle = () => {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.width = particle.style.height = Math.random() * 12 + 5 + 'px';
        particle.style.animationDuration = Math.random() * 15 + 10 + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        document.body.appendChild(particle);

        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 25000);
    };

    setInterval(createParticle, 1500);
}

function initNeuralNetwork() {
    const network = document.getElementById('neuralNetwork');
    if (!network) return;
    const nodeCount = 20;

    for (let i = 0; i < nodeCount; i++) {
        const node = document.createElement('div');
        node.className = 'neural-node';
        node.style.left = Math.random() * 100 + '%';
        node.style.top = Math.random() * 100 + '%';
        node.style.animationDelay = Math.random() * 3 + 's';
        network.appendChild(node);
    }

    for (let i = 0; i < nodeCount / 2; i++) {
        const connection = document.createElement('div');
        connection.className = 'neural-connection';
        connection.style.left = Math.random() * 100 + '%';
        connection.style.top = Math.random() * 100 + '%';
        connection.style.width = Math.random() * 200 + 50 + 'px';
        connection.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
        connection.style.animationDelay = Math.random() * 4 + 's';
        network.appendChild(connection);
    }
}

function initFloatingHearts() {
    const heartsContainer = document.getElementById('floatingHearts');
    if (!heartsContainer) return;

    const createHeart = () => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '💚';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = Math.random() * 6 + 8 + 's';
        heart.style.fontSize = Math.random() * 10 + 15 + 'px';
        heartsContainer.appendChild(heart);

        setTimeout(() => {
            if (heart.parentNode) {
                heart.remove();
            }
        }, 14000);
    };

    setInterval(createHeart, 8000);
}

// -----------------------------
// Event Listeners
// -----------------------------
function setupEventListeners() {
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    const soundBtn = document.getElementById('soundToggle');
    if (soundBtn) soundBtn.addEventListener('click', toggleSound);

    const emergencyBtn = document.getElementById('emergencyToggle');
    if (emergencyBtn) emergencyBtn.addEventListener('click', toggleEmergency);

    const notificationBtn = document.getElementById('notificationToggle');
    if (notificationBtn) notificationBtn.addEventListener('click', toggleNotifications);

    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.addEventListener('input', handleSearch);

    const voiceBtn = document.getElementById('voiceBtn');
    if (voiceBtn) voiceBtn.addEventListener('click', toggleVoiceSearch);

    const cameraBtn = document.getElementById('cameraBtn');
    if (cameraBtn) cameraBtn.addEventListener('click', toggleCameraSearch);

    const aiChatToggle = document.getElementById('aiChatToggle');
    if (aiChatToggle) aiChatToggle.addEventListener('click', toggleAIChat);

    const chatSend = document.getElementById('chatSend');
    if (chatSend) chatSend.addEventListener('click', sendChatMessage);

    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendChatMessage();
        });
    }
}

// -----------------------------
// Screen Navigation
// -----------------------------
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    const el = document.getElementById(screenId);
    if (el) el.classList.add('active');
    currentScreen = screenId;
    
    if (screenId === 'stageScreen') {
        updateStageTexts();
    } else if (screenId === 'optionScreen') {
        updateOptionTexts();
    }
    
    playSound(600, 150);
}

function selectLanguage(lang) {
    initAudioContext();
    selectedLanguage = lang;
    screenHistory.push('languageScreen');
    showScreen('diseaseScreen');
    updateUI();
    populateDiseases();
    populateSymptoms();
    const langNames = {
        'en': 'English',
        'hi': 'हिंदी',
        'od': 'ଓଡ଼ିଆ',
        'sat': 'ᱥᱟᱱᱛᱟᱲᱤ'
    };
    updateStatusIndicator('Language selected: ' + (langNames[lang] || lang));
}

function selectDisease(disease) {
    selectedDisease = disease;
    screenHistory.push('diseaseScreen');
    showScreen('stageScreen');
    updateStatusIndicator(`Selected disease: ${disease.name}`);
}

function selectStage(stage) {
    selectedStage = stage;
    screenHistory.push('stageScreen');
    showScreen('optionScreen');
    updateStatusIndicator(`Stage selected: ${stage}`);
}

function selectOption(option) {
    selectedOption = option;
    screenHistory.push('optionScreen');
    showScreen('resultsScreen');
    renderResults();
    updateStatusIndicator(`Option selected: ${option}`);
}

function goBack() {
    initAudioContext();
    if (screenHistory.length > 0) {
        const previousScreen = screenHistory.pop();
        showScreen(previousScreen);
        updateStatusIndicator('Navigated back');
    }
}

function startOver() {
    initAudioContext();
    selectedLanguage = null;
    selectedDisease = null;
    selectedStage = null;
    selectedOption = null;
    selectedSymptoms = [];
    screenHistory = [];
    showScreen('languageScreen');
    updateStatusIndicator('Started over');
}

// -----------------------------
// UI Updates
// -----------------------------
function updateUI() {
    if (!selectedLanguage) return;

    const texts = uiText[selectedLanguage] || uiText['en'];

    const diseaseTitleEl = document.getElementById('diseaseTitle');
    if (diseaseTitleEl) diseaseTitleEl.textContent = texts.diseaseTitle;

    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.placeholder = texts.searchPlaceholder;

    const breadcrumb = document.getElementById('breadcrumb');
    if (breadcrumb) breadcrumb.textContent = texts.step2;

    const resultsBreadcrumb = document.getElementById('resultsBreadcrumb');
    if (resultsBreadcrumb) resultsBreadcrumb.textContent = texts.step5;
}

function populateDiseases(filter = '') {
    const diseaseGrid = document.getElementById('diseaseGrid');
    if (!diseaseGrid) return;
    const diseases = diseaseData[selectedLanguage] || diseaseData['en'];

    const filteredDiseases = diseases.filter(disease =>
        (disease.name && disease.name.toLowerCase().includes(filter.toLowerCase())) ||
        (disease.category && disease.category.toLowerCase().includes(filter.toLowerCase())) ||
        (disease.en && disease.en.toLowerCase().includes(filter.toLowerCase()))
    );

    diseaseGrid.innerHTML = '';

    filteredDiseases.forEach(disease => {
        const diseaseItem = document.createElement('button');
        diseaseItem.className = 'disease-item';

        const displayName = disease.name;
        const enName = disease.en || disease.name;

        diseaseItem.innerHTML = `
            <div class="disease-header">
                <div class="disease-icon">${disease.icon || '🩺'}</div>
                <div>
                    <div class="disease-name">${displayName}</div>
                    <div class="disease-category">${disease.category || ''}</div>
                </div>
            </div>
            <div class="disease-stats">
                <span>Severity: ${disease.severity || ''}</span>
                <span>Prevalence: ${disease.prevalence || ''}</span>
            </div>
        `;
        diseaseItem.onclick = () => selectDisease({ ...disease, en: enName });
        diseaseGrid.appendChild(diseaseItem);
    });
}

function populateSymptoms() {
    const symptomTags = document.getElementById('symptomTags');
    if (!symptomTags) return;
    const symptoms = commonSymptoms[selectedLanguage] || commonSymptoms['en'];

    symptomTags.innerHTML = '';

    symptoms.forEach(symptom => {
        const tag = document.createElement('div');
        tag.className = 'symptom-tag';
        tag.textContent = symptom;
        tag.onclick = () => toggleSymptom(symptom, tag);
        symptomTags.appendChild(tag);
    });
}

function toggleSymptom(symptom, tagElement) {
    const index = selectedSymptoms.indexOf(symptom);
    if (index > -1) {
        selectedSymptoms.splice(index, 1);
        tagElement.classList.remove('selected');
    } else {
        selectedSymptoms.push(symptom);
        tagElement.classList.add('selected');
    }
}

function renderResults() {
    const resultsContainer = document.getElementById('resultsContent');
    if (!resultsContainer) return;
    resultsContainer.innerHTML = '';

    // Get disease key (English name for lookup)
    const diseaseKey = (selectedDisease && (selectedDisease.en || selectedDisease.name)) || null;
    if (!diseaseKey || !healthData[diseaseKey]) {
        resultsContainer.innerHTML = '<div class="section-title">No detailed data available for this disease.</div>';
        return;
    }

    // Get language-specific data
    const diseaseData = healthData[diseaseKey];
    const langData = diseaseData[selectedLanguage] || diseaseData['en'];
    if (!langData) {
        resultsContainer.innerHTML = '<div class="section-title">Language not supported for this disease.</div>';
        return;
    }

    // Get stage-specific data
    const stageKey = `stage${selectedStage}`;
    const stageData = langData.stages[stageKey];
    if (!stageData) {
        resultsContainer.innerHTML = '<div class="section-title">Stage data not available.</div>';
        return;
    }

    // Show based on selected option
    if (selectedOption === 'constraints' && stageData.constraints) {
        const constraintSection = document.createElement('div');
        constraintSection.className = 'constraint-section';
        
        // Section title
        const sectionTitle = document.createElement('div');
        sectionTitle.className = 'section-title';
        sectionTitle.textContent = 'Constraints';
        constraintSection.appendChild(sectionTitle);
        
        const subtitle = document.createElement('div');
        subtitle.style.color = 'rgba(255,255,255,0.8)';
        subtitle.style.textAlign = 'center';
        subtitle.style.marginBottom = '20px';
        subtitle.textContent = 'Physical & Food Restrictions';
        constraintSection.appendChild(subtitle);

        // Physical Restrictions
        if (stageData.constraints.physical && stageData.constraints.physical.length > 0) {
            const physTitle = document.createElement('div');
            physTitle.style.fontWeight = '700';
            physTitle.style.marginTop = '15px';
            physTitle.style.color = 'white';
            physTitle.style.fontSize = '1.2rem';
            physTitle.textContent = 'Physical Restrictions';
            constraintSection.appendChild(physTitle);

            stageData.constraints.physical.forEach(item => {
                const el = document.createElement('div');
                el.className = 'constraint-item';
                el.textContent = item;
                constraintSection.appendChild(el);
            });
        }

        // Food Restrictions
        if (stageData.constraints.food && stageData.constraints.food.length > 0) {
            const foodTitle = document.createElement('div');
            foodTitle.style.fontWeight = '700';
            foodTitle.style.marginTop = '25px';
            foodTitle.style.color = 'white';
            foodTitle.style.fontSize = '1.2rem';
            foodTitle.textContent = 'Food Restrictions';
            constraintSection.appendChild(foodTitle);

            stageData.constraints.food.forEach(item => {
                const el = document.createElement('div');
                el.className = 'constraint-item';
                el.textContent = item;
                constraintSection.appendChild(el);
            });
        }

        resultsContainer.appendChild(constraintSection);
    }

    if (selectedOption === 'remedies' && stageData.remedies) {
        const remedySection = document.createElement('div');
        remedySection.className = 'remedy-section';
        
        // Section title
        const sectionTitle = document.createElement('div');
        sectionTitle.className = 'section-title';
        sectionTitle.textContent = 'Remedies';
        remedySection.appendChild(sectionTitle);
        
        const subtitle = document.createElement('div');
        subtitle.style.color = 'rgba(255,255,255,0.8)';
        subtitle.style.textAlign = 'center';
        subtitle.style.marginBottom = '20px';
        subtitle.textContent = 'Ayurvedic & Home Solutions';
        remedySection.appendChild(subtitle);

        // Ayurvedic Solutions
        if (stageData.remedies.ayurvedic && stageData.remedies.ayurvedic.length > 0) {
            const ayurTitle = document.createElement('div');
            ayurTitle.style.fontWeight = '700';
            ayurTitle.style.marginTop = '15px';
            ayurTitle.style.color = 'white';
            ayurTitle.style.fontSize = '1.2rem';
            ayurTitle.textContent = 'Ayurvedic Solutions';
            remedySection.appendChild(ayurTitle);

            stageData.remedies.ayurvedic.forEach(item => {
                const el = document.createElement('div');
                el.className = 'remedy-item';
                el.textContent = item;
                remedySection.appendChild(el);
            });
        }

        // Home Remedies
        if (stageData.remedies.homemade && stageData.remedies.homemade.length > 0) {
            const homeTitle = document.createElement('div');
            homeTitle.style.fontWeight = '700';
            homeTitle.style.marginTop = '25px';
            homeTitle.style.color = 'white';
            homeTitle.style.fontSize = '1.2rem';
            homeTitle.textContent = 'Home Remedies';
            remedySection.appendChild(homeTitle);

            stageData.remedies.homemade.forEach(item => {
                const el = document.createElement('div');
                el.className = 'remedy-item';
                el.textContent = item;
                remedySection.appendChild(el);
            });
        }

        resultsContainer.appendChild(remedySection);
    }

    // If neither constraints nor remedies are selected, show both
    if (selectedOption !== 'constraints' && selectedOption !== 'remedies') {
        resultsContainer.innerHTML = '<div class="section-title">Please select either Constraints or Remedies to view information.</div>';
    }
}

// -----------------------------
// Control Functions
// -----------------------------
function toggleTheme() {
    initAudioContext();
    darkMode = !darkMode;
    document.body.classList.toggle('dark');
    const btn = document.getElementById('themeToggle');
    if (btn) btn.textContent = darkMode ? '☀️' : '🌙';
    playSound(600, 100);
    updateStatusIndicator(darkMode ? 'Dark mode enabled' : 'Light mode enabled');
}

function toggleSound() {
    initAudioContext();
    soundEnabled = !soundEnabled;
    const btn = document.getElementById('soundToggle');
    if (btn) btn.textContent = soundEnabled ? '🔊' : '🔇';
    if (soundEnabled) playSound(800, 100);
    updateStatusIndicator(soundEnabled ? 'Sound enabled' : 'Sound disabled');
}

function toggleEmergency() {
    initAudioContext();
    const emergency = document.getElementById('emergencyPanel');
    if (emergency) emergency.classList.toggle('active');
    playSound(1100, 200);
    updateStatusIndicator('Emergency panel toggled');
}

function toggleNotifications() {
    initAudioContext();
    const notifications = document.getElementById('notificationCenter');
    if (notifications) notifications.classList.toggle('active');
    playSound(750, 130);
    updateStatusIndicator('Notifications toggled');
}

// -----------------------------
// AI Chat Functions
// -----------------------------
function setupAIChat() {
    // AI chat setup
}

function toggleAIChat() {
    initAudioContext();
    aiChatActive = !aiChatActive;
    const chatPanel = document.getElementById('aiChatPanel');
    if (chatPanel) chatPanel.classList.toggle('active');
    playSound(800, 150);

    if (aiChatActive) {
        const input = document.getElementById('chatInput');
        if (input) input.focus();
    }
}

async function sendChatMessage() {
    const input = document.getElementById('chatInput');
    if (!input) return;
    const message = input.value.trim();
    if (!message) return;

    addChatMessage(message, 'user');
    input.value = '';

    showTypingIndicator();

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: message,
                user_id: currentUserId,
                context: {
                    selected_disease: (selectedDisease && selectedDisease.name) ? (selectedDisease.en || selectedDisease.name) : null,
                    selected_symptoms: selectedSymptoms,
                    language: selectedLanguage || 'en'
                }
            })
        });

        const data = await response.json();
        hideTypingIndicator();

        if (data.success) {
            addChatMessage(data.response, 'ai', true);
            playSound(600, 100);
        } else {
            addChatMessage('Sorry, I encountered an error. Please try again.', 'ai');
            console.error('Chat API error:', data.error);
        }
    } catch (error) {
        hideTypingIndicator();
        addChatMessage('Sorry, I am unable to respond right now. Please check your connection and try again.', 'ai');
        console.error('Chat request error:', error);
    }
}

function addChatMessage(message, sender, isHTML = false) {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;

    if (isHTML && sender === 'ai') {
        messageDiv.innerHTML = message;
    } else {
        messageDiv.textContent = message;
    }

    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function showTypingIndicator() {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai-message typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="typing-dot"></div>
    `;
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) indicator.remove();
}

// -----------------------------
// Voice Recognition
// -----------------------------
function setupVoiceRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onresult = function(event) {
            const transcript = event.results[0][0].transcript;
            const searchInput = document.getElementById('searchInput');
            if (searchInput) searchInput.value = transcript;
            handleSearch();
            playSound(1000, 200);
            updateStatusIndicator('Voice input processed: ' + transcript);
        };

        recognition.onerror = function(event) {
            console.log('Voice recognition error:', event.error);
            const voiceBtn = document.getElementById('voiceBtn');
            if (voiceBtn) voiceBtn.classList.remove('recording');
            updateStatusIndicator('Voice recognition error occurred');
        };

        recognition.onend = function() {
            const voiceBtn = document.getElementById('voiceBtn');
            if (voiceBtn) voiceBtn.classList.remove('recording');
        };
    } else {
        const voiceBtn = document.getElementById('voiceBtn');
        if (voiceBtn) voiceBtn.style.display = 'none';
    }
}

function toggleVoiceSearch() {
    initAudioContext();
    if (recognition) {
        const voiceBtn = document.getElementById('voiceBtn');
        if (voiceBtn && voiceBtn.classList.contains('recording')) {
            recognition.stop();
        } else {
            const langMap = {
                'hi': 'hi-IN',
                'od': 'or-IN',
                'sat': 'en-US', // Santali not widely supported, fallback to English
                'en': 'en-US'
            };
            recognition.lang = langMap[selectedLanguage] || 'en-US';
            recognition.start();
            if (voiceBtn) voiceBtn.classList.add('recording');
            playSound(1000, 100);
            updateStatusIndicator('Listening for voice input...');
        }
    }
}

function toggleCameraSearch() {
    initAudioContext();
    playSound(950, 120);
    updateStatusIndicator('Camera feature coming soon...');
    alert('Camera-based symptom scanning will be available in a future update!');
}

// -----------------------------
// Sound System
// -----------------------------
function playSound(frequency = 800, duration = 100, type = 'sine') {
    if (!soundEnabled || !audioContext) return;

    try {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequency;
        oscillator.type = type;

        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + duration / 1000);
    } catch (error) {
        console.log('Audio not supported');
    }
}

// -----------------------------
// Utility Functions
// -----------------------------
function handleSearch() {
    const input = document.getElementById('searchInput');
    if (!input) return;
    const query = input.value.trim();
    if (!query) {
        populateDiseases();
        return;
    }
    populateDiseases(query);
}

function updateStatusIndicator(text) {
    const status = document.getElementById('statusIndicator');
    if (status) {
        status.textContent = text;
        status.style.opacity = '1';
        setTimeout(() => {
            status.style.opacity = '0.85';
        }, 1000);
    } else {
        console.log('Status:', text);
    }
}

function updateHealthMetrics() {
    // Update health dashboard metrics if needed
    // This is a placeholder for future health metrics functionality
}

// -----------------------------
// Quick Start Features
// -----------------------------
function quickStart(feature) {
    initAudioContext();
    switch(feature) {
        case 'symptom-check':
            updateStatusIndicator('Quick symptom checker activated');
            if (!selectedLanguage) selectLanguage('en');
            break;
        case 'medication-reminder':
            updateStatusIndicator('Medication reminder feature');
            alert('Medication reminder system will be integrated soon!');
            break;
        case 'wellness-tips':
            updateStatusIndicator('Wellness tips activated');
            showWellnessTips();
            break;
        case 'emergency-info':
            toggleEmergency();
            break;
    }
}

function showWellnessTips() {
    const tips = [
        "Drink at least 8 glasses of water daily",
        "Take a 10-minute walk after meals",
        "Maintain a consistent sleep schedule",
        "Practice 5 minutes of deep breathing daily",
        "Include colorful vegetables in every meal"
    ];

    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    alert('Daily Wellness Tip: ' + randomTip);
}

// -----------------------------
// Initialize on DOM ready
// -----------------------------
document.addEventListener('DOMContentLoaded', init);    




// Additional JavaScript code for enhanced chatbot features
// Add these functions and variables to your existing script.js file

// New global variables for enhanced chat
let currentChatFormat = 'bullets'; // 'bullets', 'flashcards', 'mixed'
let chatHistory = [];
let isTyping = false;
let voiceRecording = false;

// Enhanced chat initialization - add this to your init() function
function initEnhancedChat() {
    setupChatEventListeners();
    setupFormatSelector();
    setupQuickActions();
    loadUserChatPreferences();
}

// Enhanced chat event listeners
function setupChatEventListeners() {
    // Chat control buttons
    const minimizeChat = document.getElementById('minimizeChat');
    if (minimizeChat) {
        minimizeChat.addEventListener('click', () => {
            const chatPanel = document.getElementById('aiChatPanel');
            if (chatPanel) chatPanel.classList.remove('active');
        });
    }

    const clearChat = document.getElementById('clearChat');
    if (clearChat) {
        clearChat.addEventListener('click', clearChatHistory);
    }

    const formatToggle = document.getElementById('formatToggle');
    if (formatToggle) {
        formatToggle.addEventListener('click', toggleFormatSelector);
    }

    // Enhanced input handlers
    const voiceInput = document.getElementById('voiceInput');
    if (voiceInput) {
        voiceInput.addEventListener('click', startVoiceInput);
    }

    const attachFile = document.getElementById('attachFile');
    if (attachFile) {
        attachFile.addEventListener('click', handleFileAttach);
    }

    // Enhanced chat input with better UX
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('input', handleChatInputChange);
        chatInput.addEventListener('paste', handleChatPaste);
    }
}

// Format selector functionality
function setupFormatSelector() {
    const formatBtns = document.querySelectorAll('.format-btn');
    formatBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const format = e.target.dataset.format;
            selectChatFormat(format);
        });
    });
}

function selectChatFormat(format) {
    currentChatFormat = format;
    
    // Update UI
    document.querySelectorAll('.format-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.format === format) {
            btn.classList.add('active');
        }
    });

    // Save preference
    saveUserChatPreferences();
    
    // Show toast notification
    showToast(`Chat format changed to ${format}`);
    
    if (soundEnabled) playSound(600, 100);
}

function toggleFormatSelector() {
    const formatSelector = document.getElementById('formatSelector');
    if (formatSelector) {
        const isVisible = formatSelector.style.display !== 'none';
        formatSelector.style.display = isVisible ? 'none' : 'block';
    }
}

// Quick actions setup
function setupQuickActions() {
    const quickActions = document.querySelectorAll('.quick-action');
    quickActions.forEach(action => {
        action.addEventListener('click', (e) => {
            const question = e.target.dataset.question;
            if (question) {
                document.getElementById('chatInput').value = question;
                sendChatMessage();
                hideQuickActions();
            }
        });
    });
}

function hideQuickActions() {
    const quickActions = document.getElementById('quickActions');
    if (quickActions) {
        quickActions.style.display = 'none';
    }
}

// Enhanced chat message sending
async function sendEnhancedChatMessage() {
    const input = document.getElementById('chatInput');
    if (!input) return;
    
    const message = input.value.trim();
    if (!message || isTyping) return;

    // Add user message to chat
    addEnhancedChatMessage(message, 'user');
    input.value = '';
    
    // Hide quick actions after first message
    hideQuickActions();
    
    // Show enhanced typing indicator
    showEnhancedTypingIndicator();
    isTyping = true;

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: message,
                user_id: currentUserId,
                format: currentChatFormat,
                context: {
                    selected_disease: (selectedDisease && selectedDisease.name) ? (selectedDisease.en || selectedDisease.name) : null,
                    selected_symptoms: selectedSymptoms,
                    language: selectedLanguage || 'en',
                    stage: selectedStage,
                    option: selectedOption
                }
            })
        });

        const data = await response.json();
        
        hideEnhancedTypingIndicator();
        isTyping = false;

        if (data.success) {
            addAIResponseMessage(data);
            chatHistory.push({
                user: message,
                ai: data.response,
                format: data.format,
                timestamp: data.timestamp,
                confidence: data.confidence
            });
            
            if (soundEnabled) playSound(600, 100);
        } else {
            addEnhancedChatMessage('Sorry, I encountered an error. Please try again.', 'ai');
            console.error('Chat API error:', data.error);
        }
    } catch (error) {
        hideEnhancedTypingIndicator();
        isTyping = false;
        addEnhancedChatMessage('Network error. Please check your connection and try again.', 'ai');
        console.error('Chat request error:', error);
    }
}

// Enhanced message display
function addEnhancedChatMessage(content, sender, timestamp = null) {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;

    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;

    const messageHeader = document.createElement('div');
    messageHeader.className = 'message-header';
    messageHeader.innerHTML = `
        <span class="message-type">${sender === 'user' ? '👤 You' : '🤖 AI Assistant'}</span>
        <span class="message-time">${timestamp || getCurrentTime()}</span>
    `;

    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.textContent = content;

    messageDiv.appendChild(messageHeader);
    messageDiv.appendChild(messageContent);
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Add animation
    messageDiv.style.opacity = '0';
    messageDiv.style.transform = 'translateY(10px)';
    
    requestAnimationFrame(() => {
        messageDiv.style.transition = 'all 0.3s ease';
        messageDiv.style.opacity = '1';
        messageDiv.style.transform = 'translateY(0)';
    });
}

// AI response with structured data
function addAIResponseMessage(responseData) {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;

    const messageDiv = document.createElement('div');
    messageDiv.className = 'message ai-message';

    // Message header with confidence
    const messageHeader = document.createElement('div');
    messageHeader.className = 'message-header';
    messageHeader.innerHTML = `
        <span class="message-type">🤖 AI Assistant</span>
        <span class="message-time">${getCurrentTime()}</span>
        <span class="confidence-badge">${Math.round((responseData.confidence || 0.7) * 100)}% confident</span>
    `;

    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';

    // Format response based on type
    if (responseData.format === 'bullets' && responseData.structured_data?.sections) {
        messageContent.innerHTML = formatBulletResponse(responseData.structured_data);
    } else if (responseData.format === 'flashcards' && responseData.structured_data?.flashcards) {
        messageContent.innerHTML = formatFlashcardResponse(responseData.structured_data.flashcards);
    } else if (responseData.format === 'mixed' && responseData.structured_data) {
        messageContent.innerHTML = formatMixedResponse(responseData.structured_data);
    } else {
        // Fallback formatting
        messageContent.innerHTML = formatBasicResponse(responseData.response);
    }

    messageDiv.appendChild(messageHeader);
    messageDiv.appendChild(messageContent);
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    // Add flashcard interactions
    setupFlashcardInteractions(messageDiv);
}

// Response formatting functions
function formatBulletResponse(structuredData) {
    let html = '';
    
    if (structuredData.sections) {
        for (const [sectionTitle, bullets] of Object.entries(structuredData.sections)) {
            if (bullets && bullets.length > 0) {
                html += `
                    <div class="bullet-section">
                        <h4 class="section-title">${sectionTitle}</h4>
                        <ul class="bullet-list">
                            ${bullets.map(bullet => `<li class="bullet-item">${bullet}</li>`).join('')}
                        </ul>
                    </div>
                `;
            }
        }
    } else if (structuredData.bullets) {
        html = `<ul class="bullet-list">${structuredData.bullets.map(b => `<li class="bullet-item">${b}</li>`).join('')}</ul>`;
    }
    
    return html;
}

function formatFlashcardResponse(flashcards) {
    if (!flashcards || flashcards.length === 0) return '';
    
    let html = '<div class="flashcard-container">';
    
    flashcards.forEach((card, index) => {
        html += `
            <div class="flashcard" data-card-id="${card.id || index}">
                <div class="flashcard-header">
                    <span class="card-number">Card ${index + 1} of ${flashcards.length}</span>
                    <button class="flip-btn" onclick="flipFlashcard(this)">🔄 Flip</button>
                </div>
                <div class="flashcard-inner">
                    <div class="flashcard-front">
                        <div class="card-type">❓ Question</div>
                        <div class="card-content">${card.question || 'No question available'}</div>
                    </div>
                    <div class="flashcard-back">
                        <div class="card-type">✅ Answer</div>
                        <div class="card-content">${card.answer || 'No answer available'}</div>
                    </div>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    return html;
}

function formatMixedResponse(structuredData) {
    let html = '';
    
    // Add bullets if available
    if (structuredData.bullets && structuredData.bullets.length > 0) {
        html += `
            <div class="quick-overview">
                <h4>📋 Quick Overview:</h4>
                <ul class="bullet-list">
                    ${structuredData.bullets.map(bullet => `<li class="bullet-item">${bullet}</li>`).join('')}
                </ul>
            </div>
        `;
    }
    
    // Add flashcards if available
    if (structuredData.flashcards && structuredData.flashcards.length > 0) {
        html += `
            <div class="detailed-info">
                <h4>📚 Detailed Information:</h4>
                ${formatFlashcardResponse(structuredData.flashcards)}
            </div>
        `;
    }
    
    return html;
}

function formatBasicResponse(response) {
    if (!response) return '';
    
    return response
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n\n/g, '</p><p>')
        .replace(/\n/g, '<br>')
        .replace(/^([^<])/, '<p>$1')
        .replace(/([^>])$/, '$1</p>')
        .replace(/<p><\/p>/g, '');
}

// Flashcard interactions
function setupFlashcardInteractions(messageElement) {
    const flashcards = messageElement.querySelectorAll('.flashcard');
    flashcards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
        
        // Keyboard support
        card.setAttribute('tabindex', '0');
        card.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                card.classList.toggle('flipped');
            }
        });
    });
}

// Global function for flip button
function flipFlashcard(button) {
    const flashcard = button.closest('.flashcard');
    if (flashcard) {
        flashcard.classList.toggle('flipped');
    }
}

// Enhanced typing indicator
function showEnhancedTypingIndicator() {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message ai-message typing-message';
    typingDiv.id = 'typingIndicator';
    
    typingDiv.innerHTML = `
        <div class="message-header">
            <span class="message-type">🤖 AI Assistant</span>
            <span class="message-time">Typing...</span>
        </div>
        <div class="message-content">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideEnhancedTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

// Voice input enhancement
function startVoiceInput() {
    if (!recognition) {
        showToast('Voice recognition not supported in this browser');
        return;
    }

    const voiceBtn = document.getElementById('voiceInput');
    
    if (voiceRecording) {
        recognition.stop();
        voiceRecording = false;
        voiceBtn.classList.remove('recording');
        voiceBtn.innerHTML = '🎤';
        return;
    }

    voiceRecording = true;
    voiceBtn.classList.add('recording');
    voiceBtn.innerHTML = '🔴';

    const langMap = {
        'hi': 'hi-IN',
        'od': 'or-IN',
        'sat': 'en-US',
        'en': 'en-US'
    };
    
    recognition.lang = langMap[selectedLanguage] || 'en-US';
    
    recognition.onresult = function(event) {
        const transcript = event.results[0][0].transcript;
        document.getElementById('chatInput').value = transcript;
        voiceRecording = false;
        voiceBtn.classList.remove('recording');
        voiceBtn.innerHTML = '🎤';
        
        if (soundEnabled) playSound(800, 150);
    };

    recognition.onerror = function(event) {
        console.error('Voice recognition error:', event.error);
        voiceRecording = false;
        voiceBtn.classList.remove('recording');
        voiceBtn.innerHTML = '🎤';
        showToast('Voice recognition failed');
    };

    recognition.onend = function() {
        voiceRecording = false;
        voiceBtn.classList.remove('recording');
        voiceBtn.innerHTML = '🎤';
    };

    recognition.start();
    if (soundEnabled) playSound(1000, 100);
}

// File attachment handler
function handleFileAttach() {
    showToast('File attachment feature coming soon!');
    if (soundEnabled) playSound(750, 120);
}

// Chat input enhancements
function handleChatInputChange(e) {
    const input = e.target;
    // Auto-resize textarea if needed
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 100) + 'px';
}

function handleChatPaste(e) {
    // Handle paste events for potential file attachments
    const items = (e.clipboardData || e.originalEvent.clipboardData).items;
    for (let item of items) {
        if (item.type.indexOf('image') !== -1) {
            showToast('Image analysis feature coming soon!');
            e.preventDefault();
            break;
        }
    }
}

// Clear chat functionality
function clearChatHistory() {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    // Keep only the welcome message
    const welcomeMessage = messagesContainer.querySelector('.welcome-message');
    messagesContainer.innerHTML = '';
    
    if (welcomeMessage) {
        messagesContainer.appendChild(welcomeMessage);
    }
    
    // Show quick actions again
    const quickActions = document.getElementById('quickActions');
    if (quickActions) {
        quickActions.style.display = 'grid';
    }
    
    chatHistory = [];
    showToast('Chat history cleared');
    
    if (soundEnabled) playSound(600, 100);
}

// User preferences for chat
function loadUserChatPreferences() {
    if (typeof(Storage) !== "undefined") {
        const savedFormat = localStorage.getItem('healthwise_chat_format');
        if (savedFormat) {
            currentChatFormat = savedFormat;
            selectChatFormat(savedFormat);
        }
    }
}

function saveUserChatPreferences() {
    if (typeof(Storage) !== "undefined") {
        localStorage.setItem('healthwise_chat_format', currentChatFormat);
    }
}

// Toast notification system
function showToast(message, duration = 3000) {
    // Remove existing toast if any
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 10000;
        font-size: 14px;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.remove();
            }
        }, 300);
    }, duration);
}

// Utility function for current time
function getCurrentTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Update the existing sendChatMessage function
// Replace your existing sendChatMessage function with this enhanced version
if (typeof sendChatMessage !== 'undefined') {
    // Backup the original function name if needed
    window.sendChatMessageOriginal = sendChatMessage;
}

// New enhanced send function
function sendChatMessage() {
    sendEnhancedChatMessage();
}

// Add to your existing init() function
// Add this line to your init() function:
// initEnhancedChat();

// CSS animation helper (add to your CSS or inject via JavaScript)
const enhancedChatStyles = `
<style>
@keyframes slideInRight {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
}

@keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(100%); opacity: 0; }
}

.message {
    transition: all 0.3s ease;
}

.flashcard-inner {
    transition: transform 0.6s;
    transform-style: preserve-3d;
}

.flashcard.flipped .flashcard-inner {
    transform: rotateY(180deg);
}
</style>
`;

// Inject styles
document.head.insertAdjacentHTML('beforeend', enhancedChatStyles);



// Enhanced file handling functions
async function handleImageUpload(file) {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('question', document.getElementById('chatInput').value || 'What can you tell me about this image?');
    
    showEnhancedTypingIndicator();
    
    try {
        const response = await fetch('/api/process_image', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        hideEnhancedTypingIndicator();
        
        if (data.success) {
            addEnhancedChatMessage('📷 Image uploaded', 'user');
            addAIResponseMessage({
                response: data.response,
                confidence: data.confidence,
                format: currentChatFormat,
                structured_data: {}
            });
        } else {
            showToast('Failed to process image: ' + (data.error || 'Unknown error'));
        }
    } catch (error) {
        hideEnhancedTypingIndicator();
        showToast('Error processing image: ' + error.message);
        console.error('Image upload error:', error);
    }
}

async function handlePDFUpload(file) {
    const formData = new FormData();
    formData.append('pdf', file);
    formData.append('question', document.getElementById('chatInput').value || 'Summarize this document');
    
    showEnhancedTypingIndicator();
    
    try {
        const response = await fetch('/api/process_pdf', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        hideEnhancedTypingIndicator();
        
        if (data.success) {
            addEnhancedChatMessage('📄 PDF uploaded', 'user');
            addAIResponseMessage({
                response: data.response,
                confidence: data.confidence,
                format: currentChatFormat,
                structured_data: {}
            });
        } else {
            showToast('Failed to process PDF: ' + (data.error || 'Unknown error'));
        }
    } catch (error) {
        hideEnhancedTypingIndicator();
        showToast('Error processing PDF: ' + error.message);
        console.error('PDF upload error:', error);
    }
}

// Update the file attach handler
function handleFileAttach() {
    initAudioContext();
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*,.pdf';
    input.onchange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        if (soundEnabled) playSound(750, 120);
        
        if (file.type.startsWith('image/')) {
            await handleImageUpload(file);
        } else if (file.type === 'application/pdf') {
            await handlePDFUpload(file);
        } else {
            showToast('Please upload an image or PDF file');
        }
    };
    input.click();
}

// Enhanced flashcard formatting with DO's and DON'Ts
function formatFlashcardResponse(flashcards) {
    if (!flashcards || flashcards.length === 0) return '';
    
    let html = '<div class="flashcard-container">';
    
    flashcards.forEach((card, index) => {
        const cardType = card.type || 'neutral';
        const bgColor = cardType === 'do' ? 'linear-gradient(135deg, #4ecdc4, #44a08d)' : 
                        cardType === 'dont' ? 'linear-gradient(135deg, #ff6b6b, #ff5252)' :
                        'linear-gradient(135deg, #667eea, #764ba2)';
        
        html += `
            <div class="flashcard" data-card-id="${card.id || index}">
                <div class="flashcard-header">
                    <span class="card-number">${cardType === 'do' ? '✅ DO' : cardType === 'dont' ? '❌ DON\'T' : `Card ${index + 1}`}</span>
                    <button class="flip-btn" onclick="flipFlashcard(this)">🔄 Flip</button>
                </div>
                <div class="flashcard-inner">
                    <div class="flashcard-front" style="background: ${bgColor};">
                        <div class="card-type">❓ Question</div>
                        <div class="card-content">${card.question || 'No question available'}</div>
                    </div>
                    <div class="flashcard-back" style="background: ${bgColor};">
                        <div class="card-type">✅ Answer</div>
                        <div class="card-content">${card.answer || 'No answer available'}</div>
                    </div>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    return html;
}