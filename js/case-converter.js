
document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const textOutput = document.getElementById('text-output');
    const uppercaseBtn = document.getElementById('uppercase-btn');
    const lowercaseBtn = document.getElementById('lowercase-btn');
    const titlecaseBtn = document.getElementById('titlecase-btn');
    const sentencecaseBtn = document.getElementById('sentencecase-btn');

    uppercaseBtn.addEventListener('click', () => {
        textOutput.value = textInput.value.toUpperCase();
    });

    lowercaseBtn.addEventListener('click', () => {
        textOutput.value = textInput.value.toLowerCase();
    });

    titlecaseBtn.addEventListener('click', () => {
        textOutput.value = textInput.value.toLowerCase().split(' ').map(word => {
            return word.charAt(0).toUpperCase() + word.slice(1);
        }).join(' ');
    });

    sentencecaseBtn.addEventListener('click', () => {
        textOutput.value = textInput.value.toLowerCase().replace(/(^\s*\w|[\.\!\?]\s*\w)/g, c => c.toUpperCase());
    });
});
