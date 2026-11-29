var lang = 'hi';
var step = 0;
var symptom = '';
var age = '';
var duration = '';
var warning = '';

function startApp(selectedLang) {
  lang = selectedLang;

  document.getElementById('lang-screen').classList.add('hidden');
  document.getElementById('chat-screen').classList.remove('hidden');

  if (lang == 'hi') {
    document.getElementById('mic-btn').innerText = '🎤 Bolkar Batayein';
    document.getElementById('text-input').placeholder = 'Ya yahan likhein...';
    addBotMessage('Namaste! Aapko kya takleef ho rahi hai? Neeche laal button dabakar bolkar batayein.');
  } else {
    document.getElementById('mic-btn').innerText = '🎤 Tap to Speak';
    document.getElementById('text-input').placeholder = 'Or type here...';
    addBotMessage('Hello! What symptoms are you having? Tap the red button below and speak.');
  }
}

function speakText(message) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    var speech = new SpeechSynthesisUtterance(message);
    
    if (lang == 'hi') {
      speech.lang = 'hi-IN';
    } else {
      speech.lang = 'en-IN';
    }
    
    speech.rate = 0.95;
    window.speechSynthesis.speak(speech);
  }
}

function addBotMessage(message) {
  var chatBox = document.getElementById('chat-box');
  var newDiv = document.createElement('div');
  newDiv.className = 'msg bot-msg';
  newDiv.innerText = message;
  chatBox.appendChild(newDiv);
  chatBox.scrollTop = chatBox.scrollHeight;

  speakText(message);
}

function addUserMessage(message) {
  var chatBox = document.getElementById('chat-box');
  var newDiv = document.createElement('div');
  newDiv.className = 'msg user-msg';
  newDiv.innerText = message;
  chatBox.appendChild(newDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function startListening() {
  var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert('Mic is not supported in this browser, please type below.');
    return;
  }

  var recognition = new SpeechRecognition();
  if (lang == 'hi') {
    recognition.lang = 'hi-IN';
  } else {
    recognition.lang = 'en-IN';
  }

  var micBtn = document.getElementById('mic-btn');

  recognition.onstart = function () {
    micBtn.classList.add('listening');
    if (lang == 'hi') {
      micBtn.innerText = '🔴 Sun raha hoon... Boliye';
    } else {
      micBtn.innerText = '🔴 Listening... Speak now';
    }
  };

  recognition.onresult = function (event) {
    var transcript = event.results[0][0].transcript;
    handleUserResponse(transcript);
  };

  recognition.onerror = function () {
    alert('Could not hear clearly, please try again or type below.');
  };

  recognition.onend = function () {
    micBtn.classList.remove('listening');
    if (lang == 'hi') {
      micBtn.innerText = '🎤 Bolkar Batayein';
    } else {
      micBtn.innerText = '🎤 Tap to Speak';
    }
  };

  recognition.start();
}

function sendText() {
  var inputBox = document.getElementById('text-input');
  var text = inputBox.value.trim();

  if (text != '') {
    inputBox.value = '';
    handleUserResponse(text);
  }
}

function handleUserResponse(answer) {
  addUserMessage(answer);

  if (step == 0) {
    symptom = answer;
    step = 1;
    if (lang == 'hi') {
      addBotMessage('Theek hai. Kripya batayein mareez ki umar (age) kitni hai?');
    } else {
      addBotMessage('Got it. Please tell me the patient age?');
    }
  } 
  else if (step == 1) {
    age = answer;
    step = 2;
    if (lang == 'hi') {
      addBotMessage('Yeh takleef kitne dinon se ho rahi hai?');
    } else {
      addBotMessage('How many days has this problem lasted?');
    }
  } 
  else if (step == 2) {
    duration = answer;
    step = 3;
    if (lang == 'hi') {
      addBotMessage('Kya saans lene mein dikkat ya seene mein tez dard hai? (Haan ya Nahi bolein)');
    } else {
      addBotMessage('Any trouble breathing or severe chest pain? (Say Yes or No)');
    }
  } 
  else if (step == 3) {
    warning = answer;
    step = 4;
    showSummary();
  }
}

function showSummary() {
  var chatBox = document.getElementById('chat-box');
  var lowerWarning = warning.toLowerCase();

  var isUrgent = false;
  if (lowerWarning.includes('haan') || lowerWarning.includes('ha') || lowerWarning.includes('yes') || lowerWarning.includes('dard') || lowerWarning.includes('pain')) {
    isUrgent = true;
  }

  var nextStep = '';
  var precautions = '';
  var spokenSummary = '';
  var cardHTML = '';

  if (lang == 'hi') {
    if (isUrgent == true) {
      nextStep = '🚨 TURANT NAZDEEKI HOSPITAL YA EMERGENCY MEIN JAYEIN.';
    } else {
      nextStep = '🏥 Nazdeeki General Doctor ya Sarkari Swasthya Kendra (PHC) mein dikhayein.';
    }

    precautions = '• Khoob paani aur ORS piyein.<br>• Poora aaram karein.<br>• Bina doctor ki salah ke tez dawai na lein.';
    spokenSummary = 'Aapki summary: Takleef hai ' + symptom + ', umar ' + age + ', aur samay ' + duration + '. Agla kadam: ' + nextStep + '.  Khoob paani aur ORS piyein. Poora aaram karein. Bina doctor ki salah ke tez dawai na lein.';

    cardHTML = '<div class="summary-card">' +
      '<h3>📋 SehatBol Summary</h3>' +
      '<p><strong>Lakshan:</strong> ' + symptom + '</p>' +
      '<p><strong>Umar aur Samay:</strong> ' + age + ' | ' + duration + '</p>' +
      '<p><strong>Agla Kadam:</strong> ' + nextStep + '</p>' +
      '<p><strong>Gharelu Savdhani:</strong><br>' + precautions + '</p>' +
      '<button class="listen-btn" onclick="speakText(\'' + spokenSummary + '\')">🔊 Poori Salah Sunein</button>' +
      '<button class="listen-btn restart-btn" onclick="location.reload()">🔄 Naya Sawal Poochein</button>' +
      '<div class="disclaimer">⚠️ Note: Yeh sirf samanya margdarshan hai, medical diagnosis nahi hai.</div>' +
      '</div>';
  } else {
    if (isUrgent == true) {
      nextStep = '🚨 VISIT THE NEAREST HOSPITAL OR EMERGENCY CARE IMMEDIATELY.';
    } else {
      nextStep = '🏥 Visit a nearby General Physician or Primary Health Centre (PHC).';
    }

    precautions = '• Drink plenty of water and fluids.<br>• Take proper rest.<br>• Avoid taking medicines without a doctor advice.';
    spokenSummary = 'Your summary: Symptoms ' + symptom + ', age ' + age + ', for ' + duration + '. Next step: ' + nextStep + 'Drink plenty of water and fluids. Take proper rest. Avoid taking medicines without a doctor advice.';

    cardHTML = '<div class="summary-card">' +
      '<h3>📋 SehatBol Summary</h3>' +
      '<p><strong>Symptoms:</strong> ' + symptom + '</p>' +
      '<p><strong>Age & Duration:</strong> ' + age + ' | ' + duration + '</p>' +
      '<p><strong>Next Care Step:</strong> ' + nextStep + '</p>' +
      '<p><strong>Home Precautions:</strong><br>' + precautions + '</p>' +
      '<button class="listen-btn" onclick="speakText(\'' + spokenSummary + '\')">🔊 Listen to Summary</button>' +
      '<button class="listen-btn restart-btn" onclick="location.reload()">🔄 Start Over</button>' +
      '<div class="disclaimer">⚠️ Note: This is general care guidance only and not a medical diagnosis.</div>' +
      '</div>';
  }

  chatBox.innerHTML = chatBox.innerHTML + cardHTML;
  chatBox.scrollTop = chatBox.scrollHeight;
  speakText(spokenSummary);
}
