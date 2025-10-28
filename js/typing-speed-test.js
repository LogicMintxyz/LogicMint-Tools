
document.addEventListener('DOMContentLoaded', () => {
    const passages = [
        "The quick brown fox jumps over the lazy dog. This sentence contains all the letters of the alphabet.",
        "Programming is the process of creating a set of instructions that tell a computer how to perform a task.",
        "The sun dipped below the horizon, painting the sky in shades of orange and pink.",
        "Never underestimate the power of a good book. It can transport you to new worlds and broaden your perspective.",
        "The internet has revolutionized the way we communicate, work, and access information."
    ];

    const testPassageEl = document.getElementById('test-passage');
    const typingInputEl = document.getElementById('typing-input');
    const timerEl = document.getElementById('timer');
    const wpmEl = document.getElementById('wpm');
    const accuracyEl = document.getElementById('accuracy');
    const restartBtn = document.getElementById('restart-btn');

    let timer;
    let time = 0;
    let isTestStarted = false;
    let currentPassage = '';

    function initializeTest() {
        clearInterval(timer);
        isTestStarted = false;
        time = 0;
        timerEl.textContent = '0s';
        wpmEl.textContent = '0';
        accuracyEl.textContent = '100%';
        typingInputEl.value = '';
        typingInputEl.disabled = false;
        currentPassage = passages[Math.floor(Math.random() * passages.length)];

        testPassageEl.innerHTML = '';
        currentPassage.split('').forEach(char => {
            const charSpan = document.createElement('span');
            charSpan.textContent = char;
            testPassageEl.appendChild(charSpan);
        });
    }

    function startTest() {
        if (!isTestStarted) {
            isTestStarted = true;
            timer = setInterval(() => {
                time++;
                timerEl.textContent = `${time}s`;
                calculateWPM();
            }, 1000);
        }
    }

    function checkInput() {
        const typedText = typingInputEl.value;
        const passageChars = testPassageEl.querySelectorAll('span');
        let correctChars = 0;

        passageChars.forEach((charSpan, index) => {
            const char = typedText[index];
            if (char == null) {
                charSpan.classList.remove('correct', 'incorrect');
            } else if (char === charSpan.textContent) {
                charSpan.classList.add('correct');
                charSpan.classList.remove('incorrect');
                correctChars++;
            } else {
                charSpan.classList.add('incorrect');
                charSpan.classList.remove('correct');
            }
        });

        calculateAccuracy(correctChars, typedText.length);
        calculateWPM();

        if (typedText.length === currentPassage.length) {
            clearInterval(timer);
            typingInputEl.disabled = true;
        }
    }

    function calculateWPM() {
        if (time === 0) return;
        const words = (typingInputEl.value.length / 5);
        const wpm = Math.round((words / time) * 60);
        wpmEl.textContent = wpm;
    }

    function calculateAccuracy(correctChars, totalTyped) {
        if (totalTyped === 0) {
            accuracyEl.textContent = '100%';
            return;
        }
        const accuracy = Math.round((correctChars / totalTyped) * 100);
        accuracyEl.textContent = `${accuracy}%`;
    }

    typingInputEl.addEventListener('input', () => {
        startTest();
        checkInput();
    });

    restartBtn.addEventListener('click', initializeTest);

    initializeTest();
});
