
document.addEventListener('DOMContentLoaded', () => {
    const sourceText = document.getElementById('source-text');
    const findText = document.getElementById('find-text');
    const replaceText = document.getElementById('replace-text');
    const replaceBtn = document.getElementById('replace-btn');
    const resultText = document.getElementById('result-text');

    replaceBtn.addEventListener('click', () => {
        resultText.value = sourceText.value.replaceAll(findText.value, replaceText.value);
    });
});
