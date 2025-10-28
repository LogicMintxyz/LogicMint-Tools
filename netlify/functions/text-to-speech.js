const txt2audio = require('txt2audio');
const fs = require('fs');
const path = require('path');

exports.handler = async function(event, context) {
    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, body: 'Method Not Allowed' };
    }

    try {
        const { text } = JSON.parse(event.body);
        if (!text) {
            return { statusCode: 400, body: 'Bad Request: Please provide text.' };
        }

        const filePath = path.join('/tmp', `output-${Date.now()}.mp3`);

        await txt2audio(text, filePath);

        const audioData = fs.readFileSync(filePath);
        const base64Audio = audioData.toString('base64');

        fs.unlinkSync(filePath); // Clean up the temp file

        return {
            statusCode: 200,
            headers: {
                'Content-Type': 'audio/mpeg',
                'Content-Disposition': 'attachment; filename="speech.mp3"',
            },
            body: base64Audio,
            isBase64Encoded: true,
        };
    } catch (error) {
        console.error('Error:', error);
        return { statusCode: 500, body: 'Internal Server Error' };
    }
};
