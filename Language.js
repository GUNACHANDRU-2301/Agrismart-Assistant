// Translations object
const translations = {
    en: {
        dashboard: "Farm Dashboard",
        cropHealth: "Crop Health",
        marketPriceTrends: "Market Price Trends",
        weatherForecast: "5-Day Weather Forecast",
        aiAssistant: "AgriSmart Assistant",
        irrigationControl: "Irrigation Control",
        pestAlerts: "Pest & Disease Alerts",
        diseaseDetection: "Crop Disease Detection",
        welcomeMessage: "Welcome, Farmer",
        quickStats: {
            temperature: "Temperature",
            humidity: "Humidity",
            rainChance: "Rain Chance",
            sunshine: "Sunshine"
        },
        cropStatus: {
            wheat: "Wheat",
            rice: "Rice", 
            corn: "Corn",
            excellent: "Excellent",
            good: "Good",
            needsAttention: "Needs Attention"
        },
        messages: {
            assistantGreeting: "Hello! How can I help you with your farm today?",
            uploadPrompt: "Drag & drop an image or click to browse"
        },
        buttons: {
            newScan: "New Scan",
            startIrrigation: "Start Irrigation",
            chooseFile: "Choose File",
            openCamera: "Open Camera",
            getRecommendations: "Get Product Recommendations",
            logout: "Logout"
        }
    },
    hi: {
        dashboard: "किसान डैशबोर्ड",
        cropHealth: "फसल स्वास्थ्य",
        marketPriceTrends: "बाजार मूल्य रुझान",
        weatherForecast: "5-दिन का मौसम पूर्वानुमान",
        aiAssistant: "एग्रीस्मार्ट सहायक",
        irrigationControl: "सिंचाई नियंत्रण",
        pestAlerts: "कीट और रोग चेतावनी",
        diseaseDetection: "फसल रोग पहचान",
        welcomeMessage: "स्वागत है, किसान",
        quickStats: {
            temperature: "तापमान",
            humidity: "आर्द्रता",
            rainChance: "बारिश की संभावना",
            sunshine: "धूप"
        },
        cropStatus: {
            wheat: "गेहूं",
            rice: "चावल", 
            corn: "मक्का",
            excellent: "उत्कृष्ट",
            good: "अच्छा",
            needsAttention: "ध्यान की आवश्यकता"
        },
        messages: {
            assistantGreeting: "नमस्ते! आज आपके खेत में मैं कैसे मदद कर सकता हूं?",
            uploadPrompt: "छवि को खींचें और छोड़ें या ब्राउज़ करने के लिए क्लिक करें"
        },
        buttons: {
            newScan: "नया स्कैन",
            startIrrigation: "सिंचाई शुरू करें",
            chooseFile: "फ़ाइल चुनें",
            openCamera: "कैमरा खोलें",
            getRecommendations: "उत्पाद सिफारिशें प्राप्त करें",
            logout: "लॉग आउट"
        }
    },
    te: {
        dashboard: "సాగు భూమి డాష్బోర్డ్",
        cropHealth: "పంట ఆరోగ్యం",
        marketPriceTrends: "మార్కెట్ ధరల రుझానాలు",
        weatherForecast: "5-రోజుల వాతావరణ అంచనా",
        aiAssistant: "అగ్రీస్మార్ట్ సహాయకుడు",
        irrigationControl: "నీటి పారుదల నియంత్రణ",
        pestAlerts: "పురుగు మరియు రోగ హెచ్చరికలు",
        diseaseDetection: "పంట రోగ నిర్ధారణ",
        welcomeMessage: "స్వాగతం, రైతు",
        quickStats: {
            temperature: "తాపమానం",
            humidity: "తేమ",
            rainChance: "వర్షం సంభావ్యత",
            sunshine: "సూర్య కాంతి"
        },
        cropStatus: {
            wheat: "గోధుమ",
            rice: "బియ్యం", 
            corn: "మకాం",
            excellent: "అత్యుత్తమం",
            good: "మంచి",
            needsAttention: "శ్రద్ధ అవసరం"
        },
        messages: {
            assistantGreeting: "నమస్కారం! నేడు మీ సాగు భూమి గురించి నేను ఎలా సహాయం చేయగలను?",
            uploadPrompt: "చిత్రాన్ని లాగండి మరియు వదిలేయండి లేదా బ్రౌజ్ చేయడానికి క్లిక్ చేయండి"
        },
        buttons: {
            newScan: "కొత్త స్కాన్",
            startIrrigation: "నీటి పారుదల ప్రారంభించు",
            chooseFile: "ఫైల్ ఎంచుకోండి",
            openCamera: "కెమెరా తెరువు",
            getRecommendations: "ఉత్పత్తి సిఫారసులు పొందండి",
            logout: "లాగ్ అవుట్"
        }
    },
    ta: {
        dashboard: "வேளாண் பணிகள் தளம்",
        cropHealth: "பயிர் ஆரோக்கியம்",
        marketPriceTrends: "சந்தை விலை போக்குகள்",
        weatherForecast: "5-நாள் வானிலை முன்னறிவிப்பு",
        aiAssistant: "அகிரிஸ்மார்ட் உதவியாளர்",
        irrigationControl: "நீர்ப்பாசன கட்டுப்பாடு",
        pestAlerts: "பூச்சி மற்றும் நோய் அறிவிப்புகள்",
        diseaseDetection: "பயிர் நோய் கண்டறிதல்",
        welcomeMessage: "வரவேற்பு, விவசாயி",
        quickStats: {
            temperature: "வெப்பநிலை",
            humidity: "ஈரப்பதம்",
            rainChance: "மழை வாய்ப்பு",
            sunshine: "சூரிய ஒளி"
        },
        cropStatus: {
            wheat: "கோதுமை",
            rice: "அரிசி", 
            corn: "சோளம்",
            excellent: "சிறப்பு",
            good: "நல்ல",
            needsAttention: "கவனம் தேவை"
        },
        messages: {
            assistantGreeting: "வணக்கம்! இன்று உங்கள் வேளாண் நிலத்தில் நான் எப்படி உதவ முடியும்?",
            uploadPrompt: "பிம்பத்தை இழுத்து விடுங்கள் அல்லது பிக்ரவுஸ் செய்ய கிளிக் செய்யுங்கள்"
        },
        buttons: {
            newScan: "புதிய ஸ்கேன்",
            startIrrigation: "நீர்ப்பாசனம் தொடங்கு",
            chooseFile: "கோப்பை தேர்ந்தெடு",
            openCamera: "கேமரா திற",
            getRecommendations: "தயாரிப்பு பரிந்துரைகளைப் பெறுங்கள்",
            logout: "வெளிச்செல்"
        }
    },
    pa: {
        dashboard: "ਖੇਤ ਡੈਸ਼ਬੋਰਡ",
        cropHealth: "ਫਸਲ ਦੀ ਸਿਹਤ",
        marketPriceTrends: "ਮਾਰਕੀਟ ਕੀਮਤ ਰੁਝਾਨ",
        weatherForecast: "5-ਦਿਨਾਂ ਦਾ ਮੌਸਮ ਪੂਰਵਾਨੁਮਾਨ",
        aiAssistant: "ਏਗਰੀਸਮਾਰਟ ਸਹਾਇਕ",
        irrigationControl: "ਸਿੰਚਾਈ ਨਿਯੰਤਰਣ",
        pestAlerts: "ਕੀੜੇ ਅਤੇ ਬੀਮਾਰੀ ਚੇਤਾਵਨੀਆਂ",
        diseaseDetection: "ਫਸਲ ਦੀ ਬੀਮਾਰੀ ਦੀ ਪਛਾਣ",
        welcomeMessage: "ਸਵਾਗਤ ਹੈ, ਕਿਸਾਨ",
        quickStats: {
            temperature: "ਤਾਪਮਾਨ",
            humidity: "ਨਮੀ",
            rainChance: "ਮੀਂਹ ਦੀ ਸੰਭਾਵਨਾ",
            sunshine: "ਧੁੱਪ"
        },
        cropStatus: {
            wheat: "਼ਗਹਿੱਣਾ",
            rice: "ਚਾਵਲ", 
            corn: "ਮੱਕੀ",
            excellent: "ਸਰਵੋਤਮ",
            good: "ਚੰਗਾ",
            needsAttention: "ਧਿਆਨ ਦੀ ਲੋੜ"
        },
        messages: {
            assistantGreeting: "ਨਮਸਤੇ! ਅੱਜ ਤੁਹਾਡੀ ਖੇਤੀ ਵਿੱਚ ਮੈਂ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
            uploadPrompt: "ਇੱਕ ਚਿੱਤਰ ਖਿੱਚੋ ਅਤੇ ਛੱਡੋ ਜਾਂ ਬਰਾਊਜ਼ ਕਰਨ ਲਈ ਕਲਿੱਕ ਕਰੋ"
        },
        buttons: {
            newScan: "ਨਵਾਂ ਸਕੈਨ",
            startIrrigation: "ਸਿੰਚਾਈ ਸ਼ੁਰੂ ਕਰੋ",
            chooseFile: "ਫਾਈਲ ਚੁਣੋ",
            openCamera: "ਕੈਮਰਾ ਖੋਲੋ",
            getRecommendations: "ਉਤਪਾਦ ਸਿਫਾਰਸ਼ਾਂ ਪ੍ਰਾਪਤ ਕਰੋ",
            logout: "ਲੌਗ ਆਉਟ"
        }
    }
};

// Function to change language
function changeLanguage(language) {
    const selectedLang = translations[language] || translations['en'];

    // Update dashboard text
    document.querySelector('.dashboard-section h2').textContent = selectedLang.dashboard;

    // Update crop health section
    const cropHealthCard = document.querySelector('.crop-health h3');
    if (cropHealthCard) cropHealthCard.textContent = selectedLang.cropHealth;

    // Update crop names and statuses
    const cropElements = document.querySelectorAll('.crop h4');
    const cropStatusElements = document.querySelectorAll('.crop span');

    if (cropElements.length >= 3) {
        cropElements[0].textContent = selectedLang.cropStatus.wheat;
        cropElements[1].textContent = selectedLang.cropStatus.rice;
        cropElements[2].textContent = selectedLang.cropStatus.corn;
    }

    if (cropStatusElements.length >= 3) {
        cropStatusElements[0].textContent = selectedLang.cropStatus.excellent;
        cropStatusElements[1].textContent = selectedLang.cropStatus.good;
        cropStatusElements[2].textContent = selectedLang.cropStatus.needsAttention;
    }

    // Update quick stats labels
    const quickStatsLabels = document.querySelectorAll('.stat-card p');
    if (quickStatsLabels.length >= 4) {
        quickStatsLabels[0].textContent = selectedLang.quickStats.temperature;
        quickStatsLabels[1].textContent = selectedLang.quickStats.humidity;
        quickStatsLabels[2].textContent = selectedLang.quickStats.rainChance;
        quickStatsLabels[3].textContent = selectedLang.quickStats.sunshine;
    }

    // Update market prices section
    const marketPricesTitle = document.querySelector('#market-price h3');
    if (marketPricesTitle) marketPricesTitle.textContent = selectedLang.marketPriceTrends;

    // Update weather forecast section
    const weatherForecastTitle = document.querySelector('.weather-forecast h3');
    if (weatherForecastTitle) weatherForecastTitle.textContent = selectedLang.weatherForecast;

    // Update AI Assistant section
    const aiAssistantTitle = document.querySelector('.ai-assistant h3');
    if (aiAssistantTitle) aiAssistantTitle.textContent = selectedLang.aiAssistant;

    // Update buttons
    const buttons = document.querySelectorAll('button');
    if (buttons.length >= 6) {
        buttons[0].textContent = selectedLang.buttons.newScan;
        buttons[1].textContent = selectedLang.buttons.startIrrigation;
        buttons[2].textContent = selectedLang.buttons.chooseFile;
        buttons[3].textContent = selectedLang.buttons.openCamera;
        buttons[4].textContent = selectedLang.buttons.getRecommendations;
        buttons[5].textContent = selectedLang.buttons.logout;
    }

    // Update messages
    const assistantGreeting = document.querySelector('.ai-assistant p');
    if (assistantGreeting) assistantGreeting.textContent = selectedLang.messages.assistantGreeting;

    const uploadPrompt = document.querySelector('.upload-section p');
    if (uploadPrompt) uploadPrompt.textContent = selectedLang.messages.uploadPrompt;
}

// Event listener for language selector
document.getElementById('language').addEventListener('change', function() {
    const selectedLanguage = this.value;
    changeLanguage(selectedLanguage);
});