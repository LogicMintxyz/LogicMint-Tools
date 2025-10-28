
document.addEventListener('DOMContentLoaded', () => {
    const paragraphCountInput = document.getElementById('paragraph-count');
    const textOutput = document.getElementById('text-output');
    const generateBtn = document.getElementById('generate-btn');

    const loremIpsumParagraphs = [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
        'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
        'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
        'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.',
        'Eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
        'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.',
        'Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.'
    ];

    generateBtn.addEventListener('click', () => {
        const paragraphCount = parseInt(paragraphCountInput.value, 10);
        let result = '';
        for (let i = 0; i < paragraphCount; i++) {
            result += loremIpsumParagraphs[i % loremIpsumParagraphs.length] + '\n\n';
        }
        textOutput.value = result.trim();
    });
});
