
document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const voiceSelect = document.getElementById('voice-select');
    const rate = document.getElementById('rate');
    const rateValue = document.getElementById('rate-value');
    const pitch = document.getElementById('pitch');
    const pitchValue = document.getElementById('pitch-value');
    const speakBtn = document.getElementById('speak-btn');
    const stopBtn = document.getElementById('stop-btn');
    const downloadBtn = document.getElementById('download-btn');

    let voices = [];

    function populateVoiceList() {
        voices = speechSynthesis.getVoices();
        voiceSelect.innerHTML = voices
            .map(voice => `<option value="${voice.name}">${voice.name} (${voice.lang})</option>`)
            .join('');
    }

    function speak() {
        if (speechSynthesis.speaking) {
            console.error('Speech synthesis is already speaking.');
            return;
        }
        if (textInput.value !== '') {
            const utterance = new SpeechSynthesisUtterance(textInput.value);
            const selectedVoiceName = voiceSelect.value;
            const selectedVoice = voices.find(voice => voice.name === selectedVoiceName);

            utterance.voice = selectedVoice;
            utterance.rate = rate.value;
            utterance.pitch = pitch.value;

            speechSynthesis.speak(utterance);
        }
    }

    function stop() {
        speechSynthesis.cancel();
    }

    // Voices are loaded asynchronously
    speechSynthesis.onvoiceschanged = populateVoiceList;

    speakBtn.addEventListener('click', speak);
    stopBtn.addEventListener('click', stop);

    rate.addEventListener('input', () => {
        rateValue.textContent = rate.value;
    });

    pitch.addEventListener('input', () => {
        pitchValue.textContent = pitch.value;
    });

    // Initial population, in case voices are already loaded
    populateVoiceList();

    async function download() {
        if (textInput.value.trim() === '') {
            alert('Please enter some text to download.');
            return;
        }

        downloadBtn.textContent = 'Downloading...';
        downloadBtn.disabled = true;

        try {
            const response = await fetch('/.netlify/functions/text-to-speech', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text: textInput.value }),
            });

            if (!response.ok) {
                throw new Error('Failed to generate audio.');
            }

            const audioBlob = await response.blob();
            const url = window.URL.createObjectURL(audioBlob);
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            a.download = 'speech.mp3';
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);

        } catch (error) {
            console.error('Download error:', error);
            alert('An error occurred while generating the audio. Please try again.');
        } finally {
            downloadBtn.textContent = 'Download';
            downloadBtn.disabled = false;
        }
    }

    downloadBtn.addEventListener('click', download);
});
