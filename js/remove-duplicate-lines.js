
document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const textOutput = document.getElementById('text-output');
    const removeDuplicatesBtn = document.getElementById('remove-duplicates-btn');

    removeDuplicatesBtn.addEventListener('click', () => {
        const lines = textInput.value.split('\n');
        const uniqueLines = [...new Set(lines)];
        textOutput.value = uniqueLines.join('\n');
    });
});
