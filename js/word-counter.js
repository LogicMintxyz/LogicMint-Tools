document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const wordCountSpan = document.getElementById('word-count');
    const charCountSpan = document.getElementById('char-count');

    textInput.addEventListener('input', () => {
        const text = textInput.value.trim();

        // Character count
        const charCount = text.length;
        charCountSpan.textContent = charCount;

        // Word count
        const words = text.split(/\s+/).filter(word => word.length > 0);
        const wordCount = words.length;
        wordCountSpan.textContent = wordCount;
    });
});
