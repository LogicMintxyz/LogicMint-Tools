
document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const sentenceCount = document.getElementById('sentence-count');
    const summarizeBtn = document.getElementById('summarize-btn');
    const summaryOutput = document.getElementById('summary-output');

    summarizeBtn.addEventListener('click', () => {
        const text = textInput.value;
        const numSentences = parseInt(sentenceCount.value, 10);
        const summary = summarize(text, numSentences);
        summaryOutput.value = summary;
    });

    function summarize(text, numSentences) {
        if (!text.trim()) return '';

        // 1. Split text into sentences
        const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];

        // 2. Create a frequency map of words
        const wordFrequencies = {};
        const words = text.toLowerCase().replace(/[^a-zA-Z ]/g, "").split(/\s+/);
        words.forEach(word => {
            wordFrequencies[word] = (wordFrequencies[word] || 0) + 1;
        });

        // 3. Score each sentence based on word frequencies
        const sentenceScores = {};
        sentences.forEach((sentence, index) => {
            let score = 0;
            const sentenceWords = sentence.toLowerCase().replace(/[^a-zA-Z ]/g, "").split(/\s+/);
            sentenceWords.forEach(word => {
                score += wordFrequencies[word] || 0;
            });
            sentenceScores[index] = score / sentenceWords.length; // Normalize by sentence length
        });

        // 4. Get the indices of the top N sentences
        const sortedSentenceIndices = Object.keys(sentenceScores).sort((a, b) => sentenceScores[b] - sentenceScores[a]);
        const topSentenceIndices = sortedSentenceIndices.slice(0, numSentences).map(i => parseInt(i, 10));

        // 5. Sort the top sentences by their original order
        topSentenceIndices.sort((a, b) => a - b);

        // 6. Join the top sentences to form the summary
        return topSentenceIndices.map(index => sentences[index].trim()).join(' ');
    }
});
