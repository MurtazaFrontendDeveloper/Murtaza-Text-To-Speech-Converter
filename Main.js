let speech = new SpeechSynthesisUtterance();
let voices = [];

let voiceSelection = document.querySelector('.VoiceSelection');

window.speechSynthesis.onvoiceschanged = () => {
    voices = window.speechSynthesis.getVoices();
    speech.voice = voices[0];
    voiceSelection.innerHTML = ""; // clear old options
    voices.forEach((voice, i) => {
        let option = new Option(voice.name, i);
        voiceSelection.add(option);
    });
};

voiceSelection.addEventListener("change",()=>{
    speech.voice = voices[voiceSelection.value];
})

let textare = document.querySelector('.texta')

document.querySelector('.Btn').addEventListener('click', () => {
    speech.text = textare.value;
    window.speechSynthesis.speak(speech);
});