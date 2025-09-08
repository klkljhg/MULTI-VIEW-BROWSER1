document.addEventListener('DOMContentLoaded', () => {
    const browserContainer = document.getElementById('browserContainer');
    const urlInput = document.getElementById('urlInput');
    const addTabButton = document.getElementById('addTab');
    const goButton = document.getElementById('goButton');

    // Function to create a new browser view
    function createBrowserView(url = 'about:blank') {
        const browserView = document.createElement('div');
        browserView.classList.add('browser-view');

        browserView.innerHTML = `
            <div class="view-header">
                <input type="text" class="view-url" value="${url}">
                <button class="view-go">Go</button>
                <button class="close-view">X</button>
            </div>
            <iframe src="${url}"></iframe>
        `;

        browserContainer.appendChild(browserView);

        // Add event listeners for the new view's controls
        const viewUrlInput = browserView.querySelector('.view-url');
        const viewGoButton = browserView.querySelector('.view-go');
        const closeViewButton = browserView.querySelector('.close-view');
        const iframe = browserView.querySelector('iframe');

        viewGoButton.addEventListener('click', () => {
            const newUrl = viewUrlInput.value;
            iframe.src = newUrl;
        });

        viewUrlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const newUrl = viewUrlInput.value;
                iframe.src = newUrl;
            }
        });

        closeViewButton.addEventListener('click', () => {
            browserView.remove();
        });
    }

    // Event listener for the global "Add View" button
    addTabButton.addEventListener('click', () => {
        const currentUrl = urlInput.value;
        createBrowserView(currentUrl);
    });

    // Event listener for the global "Go" button
    goButton.addEventListener('click', () => {
        const currentUrl = urlInput.value;
        // Update the URL of the first active iframe or all iframes, depending on desired behavior
        // For simplicity, let's update all existing iframes with the global URL input
        browserContainer.querySelectorAll('.browser-view iframe').forEach(iframe => {
            iframe.src = currentUrl;
        });
        browserContainer.querySelectorAll('.browser-view .view-url').forEach(urlInputElem => {
            urlInputElem.value = currentUrl;
        });

        // If no views exist, create one
        if (browserContainer.children.length === 0) {
            createBrowserView(currentUrl);
        }
    });

    // Handle "Enter" key press on the global URL input
    urlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            goButton.click();
        }
    });

    // Initialize the first browser view's event listeners
    // (Since it's hardcoded in HTML, we need to attach its listeners)
    const initialView = browserContainer.querySelector('.browser-view');
    if (initialView) {
        const initialViewUrlInput = initialView.querySelector('.view-url');
        const initialViewGoButton = initialView.querySelector('.view-go');
        const initialCloseViewButton = initialView.querySelector('.close-view');
        const initialIframe = initialView.querySelector('iframe');

        initialViewGoButton.addEventListener('click', () => {
            const newUrl = initialViewUrlInput.value;
            initialIframe.src = newUrl;
        });

        initialViewUrlInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const newUrl = initialViewUrlInput.value;
                initialIframe.src = newUrl;
            }
        });

        initialCloseViewButton.addEventListener('click', () => {
            initialView.remove();
        });
    } else {
        // If no initial view, create one with the default URL
        createBrowserView(urlInput.value);
    }
});