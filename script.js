
/* DARK MODE */
function toggleDarkMode(){
document.body.classList.toggle("dark");
}

/* SCROLL */
function scrollToAppointment(){
document.getElementById("appointment").scrollIntoView({behavior:"smooth"});
}

/* DOCTOR BOOKING */
function bookDoctor(name){
alert("Booking for " + name);
}

/* FORM */
document.getElementById("appointmentForm").addEventListener("submit",function(e){
e.preventDefault();
alert("Appointment saved!");

});

/* CHAT TOGGLE */
function toggleChat(){
let chat = document.getElementById("chat-body");
chat.style.display = chat.style.display === "block" ? "none" : "block";
}

/* CHAT AI */
function getAIResponse(msg){

if(msg.includes("fever")) return "Drink water and rest.";
if(msg.includes("hello")) return "Hello! I am KIRA AI Doctor.";
if(msg.includes("price")) return "Consultation is 5000 RWF";

return "Please visit clinic for more help.";
}

/* CHAT SEND */
function sendMessage(){

let input = document.getElementById("chat-input");
let box = document.getElementById("chat-messages");

box.innerHTML += "<p>You: "+input.value+"</p>";

let reply = getAIResponse(input.value.toLowerCase());

box.innerHTML += "<p>AI: "+reply+"</p>";

speak(reply);

input.value = "";
}

/* VOICE */
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = SpeechRecognition ? new SpeechRecognition() : null;

function startVoice(){
if(!recognition){
alert("Not supported");
return;
}

recognition.start();

recognition.onresult = function(e){
let text = e.results[0][0].transcript;
document.getElementById("chat-input").value = text;
sendMessage();
};
}

/* SPEECH */
function speak(text){
let speech = new SpeechSynthesisUtterance(text);
speech.lang = "en-US";
window.speechSynthesis.speak(speech);
}