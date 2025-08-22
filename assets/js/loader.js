// assets/js/loader.js

const loadComponent = (selector, url) => {
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`Failed to load ${url}: ${response.statusText}`);
            }
            return response.text();
        })
        .then(data => {
            const element = document.querySelector(selector);
            if (element) {
                element.innerHTML = data;
                // Find all script tags in the loaded content
                const scripts = element.querySelectorAll("script");
                scripts.forEach(script => {
                    // Create a new script element
                    const newScript = document.createElement("script");
                    // Copy all attributes (like src, async, defer)
                    Array.from(script.attributes).forEach(attr => {
                        newScript.setAttribute(attr.name, attr.value);
                    });
                    // Copy the inline script content
                    newScript.textContent = script.textContent;
                    // Replace the old script tag with the new one. This is crucial as it forces the browser to execute the script.
                    script.parentNode.replaceChild(newScript, script);
                });
            } else {
                console.warn(`Element with selector "${selector}" not found.`);
            }
        })
        .catch(error => console.error(`Error loading component:`, error));
};

// When the main document is ready, load the navbar and footer
document.addEventListener("DOMContentLoaded", () => {
    loadComponent("#navbar-placeholder", "navbar.html");
    loadComponent("#footer-placeholder", "footer.html");
});