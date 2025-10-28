
document.addEventListener('DOMContentLoaded', () => {
    const textInput = document.getElementById('text-input');
    const slugOutput = document.getElementById('slug-output');
    const generateSlugBtn = document.getElementById('generate-slug-btn');

    generateSlugBtn.addEventListener('click', () => {
        const text = textInput.value;
        const slug = text
            .toLowerCase()
            .trim()
            .replace(/[^\w\s-]/g, '')
            .replace(/[\s_-]+/g, '-')
            .replace(/^-+|-+$/g, '');
        slugOutput.value = slug;
    });
});
