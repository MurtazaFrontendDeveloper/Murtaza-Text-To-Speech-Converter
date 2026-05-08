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

let Btn = document.querySelector('.Btn')
Btn.addEventListener('click', () => {

    if(window.speechSynthesis.speaking){
        window.speechSynthesis.cancel();
        Btn.innerHTML = `<i class="bi bi-play-fill"></i> Listen`;
    } 
    else {
        if(textare.value.trim() !== ""){
            speech.text = textare.value;
            window.speechSynthesis.speak(speech);
            Btn.innerHTML = `Stop Listening`;
        }
    }
});