
let lang = 'hi';
let recognition = null;
let previousReply = '';
let lastDisease = [];

const diseases = [
{
keys:['बुखार','बुखार है','बदन गर्म','तेज बुखार','bukhar','bukhaar','fever'],
hi:'🤒 बुखार में तापमान जांचें, पानी पिएं और आराम करें। बुखार बना रहे या बढ़े तो डॉक्टर से मिलें।',
en:'🤒 Check your temperature, drink fluids and rest. Consult a doctor if fever persists.'
},
{
keys:['खांसी','खाँसी','सूखी खांसी','बलगम वाली खांसी','khansi','khasi','cough','coughing'],
hi:'😷 खांसी में गुनगुने तरल पदार्थ पिएं। गरारे कर सकते हैं। सांस लेने में परेशानी हो तो तुरंत मदद लें।',
en:'😷 Drink warm fluids. Try salt-water gargles. Seek help for breathing difficulty.'
},
{
keys:['जुकाम','सर्दी','नाक बहना','नाक बंद','छींक','jukam','jukham','cold','runny nose','blocked nose'],
hi:'🤧 जुकाम में आराम करें, पानी पिएं और नाक बंद होने पर saline drops इस्तेमाल कर सकते हैं।',
en:'🤧 Rest, drink fluids and consider saline nasal drops.'
},
{
keys:['पेट दर्द','पेट में दर्द','पेट दुख','पेट खराब','पेट में ऐंठन','pet dard','pet me dard','stomach pain','stomach ache','abdominal pain'],
hi:'🍲 पेट दर्द में हल्का खाना खाएं और पानी पिएं। तेज या लगातार दर्द हो तो डॉक्टर से मिलें।',
en:'🍲 Eat light food and drink water. Seek care for severe or persistent pain.'
},
{
keys:['दस्त','लूज मोशन','बार बार टट्टी','पतले दस्त','dast','loose motion','diarrhea','diarrhoea'],
hi:'💧 दस्त में ORS का घोल थोड़ी-थोड़ी मात्रा में पिएं। पेशाब कम हो या खून आए तो डॉक्टर से मिलें।',
en:'💧 Sip ORS regularly. Seek care for dehydration or blood in stool.'
},
{
keys:['उल्टी','उलटी','जी मिचलाना','जी खराब','ulti','vomiting','vomit','nausea'],
hi:'🤢 उल्टी में पानी या ORS के छोटे घूंट लें। बार-बार उल्टी हो तो डॉक्टर से मिलें।',
en:'🤢 Take small sips of water or ORS. Seek care if vomiting continues.'
},
{
keys:['सिर दर्द','सिर में दर्द','सर दर्द','माथे में दर्द','सिर भारी','sar dard','sir dard','headache','head pain'],
hi:'🧠 सिर दर्द में आराम करें और पानी पिएं। अचानक बहुत तेज सिर दर्द हो तो इमरजेंसी सहायता लें।',
en:'🧠 Rest and stay hydrated. Sudden severe headache needs emergency care.'
},
{
keys:['कमजोरी','थकान','थकावट','शरीर टूटना','kamzori','thakan','weakness','fatigue','tired'],
hi:'💪 पर्याप्त नींद लें, संतुलित भोजन करें और पानी पिएं। कमजोरी बनी रहे तो डॉक्टर से जांच कराएं।',
en:'💪 Get enough sleep, eat balanced meals and stay hydrated.'
},
{
keys:['दांत दर्द','दांत में दर्द','दांत दुखना','मसूड़ों में दर्द','daant dard','toothache','tooth pain'],
hi:'🦷 गुनगुने नमक-पानी से कुल्ला करें और दंत चिकित्सक को दिखाएं।',
en:'🦷 Rinse with warm salt water and see a dentist.'
},
{
keys:['खुजली','दाने','लाल दाने','त्वचा पर दाने','एलर्जी','khujli','itching','rash','skin allergy','allergy'],
hi:'🩹 त्वचा साफ रखें और खुजलाने से बचें। फैलते हुए दाने हों तो डॉक्टर से मिलें।',
en:'🩹 Keep skin clean and avoid scratching. Consult a doctor for spreading rashes.'
},
{
keys:['आंख में जलन','आंखों में जलन','आंख लाल','आंख में दर्द','आंख से पानी','aankh','ankh','eye pain','red eyes'],
hi:'👁️ आंखों को न रगड़ें। तेज दर्द या नजर में बदलाव हो तो तुरंत नेत्र चिकित्सक से मिलें।',
en:'👁️ Avoid rubbing your eyes. Seek care for severe pain or vision changes.'
},
{
keys:['कमर दर्द','कमर में दर्द','पीठ दर्द','गर्दन दर्द','kamar dard','back pain','neck pain'],
hi:'🦴 भारी सामान उठाने से बचें और हल्की गतिविधि रखें। पैरों में कमजोरी या पेशाब पर नियंत्रण न रहे तो इमरजेंसी जाएं।',
en:'🦴 Avoid heavy lifting. Leg weakness or loss of bladder control requires emergency care.'
},
{
keys:['बीपी','ब्लड प्रेशर','हाई बीपी','लो बीपी','शुगर','डायबिटीज','ब्लड शुगर','bp','blood pressure','sugar','diabetes'],
hi:'🩺 BP या ब्लड शुगर जांचें। डॉक्टर की दवा खुद से बंद न करें और नियमित जांच कराएं।',
en:'🩺 Check your blood pressure or glucose. Do not stop prescribed medication yourself.'
}
];

const followUps = [
'अब क्या करूं','अब क्या करू','आगे क्या करूं',
'आगे क्या करू','क्या करना चाहिए','कैसे ठीक होगा',
'कैसे ठीक हो','और क्या करें','क्या उपाय है',
'इलाज क्या है','दवा क्या लें','क्या करना होगा',
'अब बताओ','फिर क्या','कितने दिन में ठीक',
'aage kya karu','ab kya karu','kya karna chahiye',
'kaise thik hoga','how to cure','what should i do',
'what to do next','any treatment','medicine kya le'
];

function startApp(language) {
lang = language;
previousReply = '';
lastDisease = [];

document.getElementById('lang-screen').classList.add('hidden');
document.getElementById('chat-screen').classList.remove('hidden');
document.getElementById('chat').innerHTML = '';

document.getElementById('message').placeholder =
lang === 'hi' ? 'अपनी परेशानी लिखें...' : 'Describe your symptoms...';

document.getElementById('mic').textContent =
lang === 'hi' ? '🎤 बोलकर बताएं' : '🎤 Tap to Speak';

bot(lang === 'hi'
? 'नमस्ते! आपको क्या परेशानी है? अपने लक्षण बताएं।'
: 'Hello! Tell me what symptoms you are experiencing.');
}

function addMessage(text,type) {
const div = document.createElement('div');
div.className = 'msg ' + type;
div.textContent = text;

const box = document.getElementById('chat');
box.appendChild(div);
box.scrollTop = box.scrollHeight;
}

function bot(text) {
addMessage(text,'bot');

if(window.speechSynthesis) {
speechSynthesis.cancel();
const speech = new SpeechSynthesisUtterance(text);
speech.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
speech.rate = 0.95;
speechSynthesis.speak(speech);
}
}

function normalize(text) {
return text.toLowerCase()
.replace(/[.,!?।,;:]/g,' ')
.replace(/\s+/g,' ')
.trim();
}

function emergency(text) {
const patterns = [
'सांस लेने में दिक्कत','सांस नहीं आ',
'सांस फूल','breathing difficulty',
'difficulty breathing','सीने में तेज दर्द',
'छाती में दर्द','severe chest pain',
'बेहोश','unconscious','अचानक कमजोरी',
'sudden weakness','गले में सूजन',
'चेहरे में सूजन','खून की उल्टी'
];

return patterns.some(p => text.includes(p));
}

function reply(message) {
const text = normalize(message);
if(!text) return;

addMessage(message,'user');

if(emergency(text)) {
bot(lang === 'hi'
? '🚨 यह आपात स्थिति हो सकती है। तुरंत अस्पताल जाएं या भारत में 112 पर कॉल करें।'
: '🚨 This may be an emergency. Seek emergency care or call 112 in India.');
return;
}

// आगे के सवालों के जवाब
if(followUps.some(word => text.includes(normalize(word)))) {
if(lastDisease.length > 0) {
bot(lang === 'hi'
? 'आपकी बताई परेशानी के लिए: आराम करें, पर्याप्त पानी पिएं और पहले बताए गए उपाय अपनाएं। हर व्यक्ति में ठीक होने का समय अलग हो सकता है। परेशानी बढ़े या आराम न मिले तो डॉक्टर से जांच कराएं। बिना डॉक्टर की सलाह दवा न लें।'
: 'For the symptoms you described, rest, stay hydrated and follow the earlier advice. Recovery time varies. Consult a doctor if symptoms worsen or do not improve. Do not take medicines without appropriate advice.');
} else {
bot(lang === 'hi'
? 'पहले अपनी परेशानी बताएं, फिर मैं आपको सामान्य देखभाल के उपाय बताऊंगा।'
: 'Please tell me your symptoms first.');
}
return;
}

// सामान्य बातचीत
if(/^(नहीं|नही|no|nahi|na)$/.test(text)) {
bot(lang === 'hi' ? 'ठीक है। कोई दूसरी परेशानी हो तो बताएं।' : 'Okay. Tell me if you have another problem.');
return;
}

if(/धन्यवाद|thank you|thanks/.test(text)) {
bot(lang === 'hi' ? 'आपका स्वागत है! अपना ध्यान रखें।' : 'You are welcome! Take care.');
return;
}

// कई लक्षण पहचानना
const found = diseases.filter(d =>
d.keys.some(key => text.includes(normalize(key)))
);

if(found.length > 0) {
lastDisease = found;

const result = found.map(d =>
lang === 'hi' ? d.hi : d.en
).join('\n\n');

previousReply = result;
bot(result);
return;
}

bot(lang === 'hi'
? 'मुझे यह लक्षण समझ नहीं आया। कृपया दूसरे शब्दों में बताएं। जैसे पेट दर्द, सिर दर्द, बुखार या खांसी।'
: 'I could not understand this symptom. Please describe it differently, such as stomach pain, headache, fever or cough.');
}

function send() {
const input = document.getElementById('message');
const value = input.value.trim();
if(!value) return;
input.value = '';
reply(value);
}

function listen() {
const Speech = window.SpeechRecognition ||
window.webkitSpeechRecognition;

if(!Speech) {
alert('Chrome mein try karein ya type karein.');
return;
}

if(recognition) {
try { recognition.stop(); } catch(e) {}
}

recognition = new Speech();
recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
recognition.continuous = false;
recognition.interimResults = false;

const button = document.getElementById('mic');

recognition.onstart = () => {
button.classList.add('listening');
button.textContent = lang === 'hi' ? '🔴 सुन रहा हूं...' : '🔴 Listening...';
};

recognition.onresult = e => {
reply(e.results[0][0].transcript);
};

recognition.onerror = () => {
button.classList.remove('listening');
button.textContent = lang === 'hi' ? '🎤 बोलकर बताएं' : '🎤 Tap to Speak';
};

recognition.onend = () => {
button.classList.remove('listening');
button.textContent = lang === 'hi' ? '🎤 बोलकर बताएं' : '🎤 Tap to Speak';
};

try { recognition.start(); } catch(e) {}
}

function restart() {
if(recognition) {
try { recognition.stop(); } catch(e) {}
}

if(window.speechSynthesis) speechSynthesis.cancel();

document.getElementById('chat-screen').classList.add('hidden');
document.getElementById('lang-screen').classList.remove('hidden');

previousReply = '';
lastDisease = [];
}

document.getElementById('message').addEventListener('keydown',e => {
if(e.key === 'Enter') send();
});
