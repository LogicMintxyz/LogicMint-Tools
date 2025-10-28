
document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const textOutput = document.getElementById('text-output');
    const reverseTextBtn = document.getElementById('reverse-text-btn');

    reverseTextBtn.addEventListener('click', () => {
        textOutput.value = textInput.value.split('').reverse().join('');
    });
});
