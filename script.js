const startBtn = document.getElementById("start-btn");
const statusText = document.getElementById("status");
const userText = document.getElementById("user-text");
const jarvisText = document.getElementById("jarvis-text");
const reactor = document.getElementById("reactor");

// Speech Recognition सेटअप (Chrome/Edge में सबसे अच्छा काम करता है)
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.lang = "en-IN"; // आप इसे "hi-IN" भी कर सकते हैं

// बोलकर जवाब देने का फंक्शन
function speak(text) {
  jarvisText.textContent = text;
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  speech.rate = 1;
  speech.pitch = 1;
  window.speechSynthesis.speak(speech);
}

// माइक चालू करना
startBtn.addEventListener("click", () => {
  recognition.start();
  statusText.textContent = "सुन रहा हूँ... बोलिए";
  reactor.classList.add("listening");
});

// आवाज़ सुनने के बाद प्रोसेस करना
recognition.onresult = (event) => {
  const transcript = event.results[0][0].transcript.toLowerCase();
  userText.textContent = transcript;
  reactor.classList.remove("listening");
  statusText.textContent = "कमांड प्रोसेस हो गई";
  processCommand(transcript);
};

recognition.onerror = () => {
  reactor.classList.remove("listening");
  statusText.textContent = "आवाज़ समझ नहीं आई, फिर से कोशिश करें।";
};

// कमांड्स की लिस्ट
function processCommand(command) {
  if (command.includes("hello") || command.includes("hi")) {
    speak("Hello! How can I help you today?");
  } 
  else if (command.includes("who are you")) {
    speak("I am Jarvis, your personal web assistant.");
  } 
  else if (command.includes("time")) {
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    speak("The current time is " + now);
  } 
  else if (command.includes("date")) {
    const today = new Date().toDateString();
    speak("Today's date is " + today);
  } 
  else if (command.includes("open youtube")) {
    speak("Opening YouTube");
    window.open("https://www.youtube.com", "_blank");
  } 
  else if (command.includes("open google")) {
    speak("Opening Google");
    window.open("https://www.google.com", "_blank");
  } 
  else if (command.includes("search")) {
    const query = command.replace("search", "").trim();
    speak("Searching Google for " + query);
    window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, "_blank");
  } 
  else {
    speak("Sorry, I don't know that command yet. You can teach me in JavaScript!");
  }
}
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js")
      .catch((err) => console.log("Service Worker error:", err));
  });
}