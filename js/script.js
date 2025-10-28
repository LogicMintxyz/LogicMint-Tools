
document.addEventListener('DOMContentLoaded', () => {
    const initApp = () => {
        handleTheme();
        displayToolsByCategory();
        displayRecentlyUsedTools();
        trackCurrentTool();
    };

    const handleTheme = () => {
        const themeSwitch = document.getElementById('checkbox');
        if (!themeSwitch) return;

        const currentTheme = localStorage.getItem('theme');
        if (currentTheme) {
            document.body.classList.add(currentTheme);
            if (currentTheme === 'dark-mode') {
                themeSwitch.checked = true;
            }
        }

        themeSwitch.addEventListener('change', function() {
            if (this.checked) {
                document.body.classList.add('dark-mode');
                localStorage.setItem('theme', 'dark-mode');
            } else {
                document.body.classList.remove('dark-mode');
                localStorage.setItem('theme', 'light-mode');
            }
        });
    };

    const loadComponent = (url, elementId) => {
        return fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Failed to load ${url}`);
                }
                return response.text();
            })
            .then(data => {
                const element = document.getElementById(elementId);
                if (element) {
                    element.innerHTML = data;
                    // Trigger a custom event to signal that the component is loaded
                    const event = new Event(`${elementId}-loaded`);
                    document.dispatchEvent(event);
                }
            });
    };

    const displayToolsByCategory = () => {
        const container = document.getElementById('tool-categories-container');
        if (!container) return;

        const toolsByCategory = tools.reduce((acc, tool) => {
            acc[tool.category] = acc[tool.category] || [];
            acc[tool.category].push(tool);
            return acc;
        }, {});

        let html = '';
        for (const category in toolsByCategory) {
            html += `
                <div class="category-section">
                    <h2>${category}</h2>
                    <div class="tool-grid">
                        ${toolsByCategory[category].map(tool => `
                            <div class="tool-card">
                                <a href="${tool.url}">
                                    <h3>${tool.name}</h3>
                                    <p>${tool.description}</p>
                                </a>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
        container.innerHTML = html;
    };

    const displayRecentlyUsedTools = () => {
        const container = document.getElementById('recently-used-grid');
        if (!container) return;

        const recentToolIds = JSON.parse(localStorage.getItem('recentlyUsed')) || [];
        if (recentToolIds.length === 0) {
            container.innerHTML = '<p>Start exploring tools to see them here!</p>';
            return;
        }

        const recentTools = recentToolIds.map(id => tools.find(t => t.id === id)).filter(Boolean);
        if (recentTools.length > 0) {
            container.innerHTML = recentTools.map(tool => `
                <div class="tool-card">
                    <a href="${tool.url}">
                        <h3>${tool.name}</h3>
                        <p>${tool.description}</p>
                    </a>
                </div>
            `).join('');
        } else {
             container.innerHTML = '<p>Start exploring tools to see them here!</p>';
        }
    };

    const trackCurrentTool = () => {
        const path = window.location.pathname;
        const toolId = path.substring(path.lastIndexOf('/') + 1).replace('.html', '');

        const tool = tools.find(t => t.id === toolId);
        if (tool) {
            let recentToolIds = JSON.parse(localStorage.getItem('recentlyUsed')) || [];
            recentToolIds = recentToolIds.filter(id => id !== tool.id);
            recentToolIds.unshift(tool.id);
            if (recentToolIds.length > 6) recentToolIds.pop();
            localStorage.setItem('recentlyUsed', JSON.stringify(recentToolIds));
        }
    };

    const pathPrefix = window.location.pathname.includes('/tools/') ? '../' : '';
    loadComponent(`${pathPrefix}includes/_header.html`, 'header-placeholder');
    loadComponent(`${pathPrefix}includes/_footer.html`, 'footer-placeholder');

    document.addEventListener('header-placeholder-loaded', () => {
        initApp();
    });
});
