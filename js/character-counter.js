
document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const characterCount = document.getElementById('character-count');

    textInput.addEventListener('input', () => {
        characterCount.textContent = textInput.value.length;
    });
});
