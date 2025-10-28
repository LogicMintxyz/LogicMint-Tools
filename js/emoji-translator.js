
document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const emojiOutput = document.getElementById('emoji-output');
    const translateBtn = document.getElementById('translate-btn');

    const emojiMap = {
        'hello': '👋',
        'world': '🌎',
        'love': '❤️',
        'happy': '😄',
        'sad': '😢',
        'cat': '🐱',
        'dog': '🐶',
        'sun': '☀️',
        'moon': '🌙',
        'star': '⭐',
        'tree': '🌳',
        'car': '🚗',
        'computer': '💻',
        'phone': '📱',
        'coffee': '☕',
        'pizza': '🍕',
        'book': '📖',
        'music': '🎵',
        'time': '⏰',
        'money': '💰',
        'fire': '🔥',
        'water': '💧',
        'earth': '🌍',
        'air': '💨',
    };

    translateBtn.addEventListener('click', () => {
        let inputText = textInput.value.toLowerCase();
        let translatedText = '';
        const words = inputText.split(' ');
        words.forEach(word => {
            // Remove punctuation for better matching
            const cleanWord = word.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
            translatedText += emojiMap[cleanWord] || word;
            translatedText += ' ';
        });
        emojiOutput.value = translatedText.trim();
    });
});
