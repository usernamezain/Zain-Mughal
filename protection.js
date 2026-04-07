/**
 * DIGITAL SHIELD - Zain Mughal Portfolio Protection
 * This script prevents casual code inspection, right-clicking, and asset theft.
 */

(function () {
    'use strict';

    // 1. Disable Right-Click (Context Menu)
    document.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        return false;
    }, false);

    // 2. Disable Keyboard Shortcuts for DevTools & View Source
    document.addEventListener('keydown', function (e) {
        // Disable F12
        if (e.key === 'F12') {
            e.preventDefault();
            return false;
        }

        // Disable Ctrl+Shift+I (Inspector)
        if (e.ctrlKey && e.shiftKey && e.key === 'I') {
            e.preventDefault();
            return false;
        }

        // Disable Ctrl+Shift+J (Console)
        if (e.ctrlKey && e.shiftKey && e.key === 'J') {
            e.preventDefault();
            return false;
        }

        // Disable Ctrl+U (View Source)
        if (e.ctrlKey && e.key === 'u') {
            e.preventDefault();
            return false;
        }

        // Disable Ctrl+S (Save Page)
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            return false;
        }
    }, false);

    // 3. Disable Image Dragging
    document.addEventListener('dragstart', function (e) {
        if (e.target.nodeName === 'IMG') {
            e.preventDefault();
            return false;
        }
    }, false);

    // 4. Console Warning (The "Humiliation" Message)
    const warningStyle = [
        'color: #00ffff',
        'background: #000',
        'font-size: 30px',
        'font-weight: bold',
        'text-shadow: 2px 2px #ff00ff',
        'padding: 20px',
        'border: 5px solid #00ffff'
    ].join(';');

    const copyrightStyle = [
        'color: #ff00ff',
        'font-size: 16px',
        'font-weight: bold'
    ].join(';');

    console.log('%c STOP! ', warningStyle);
    console.log('%cThis is a protected zone. All code and assets are copyright content of Zain Mughal.', copyrightStyle);
    console.log('%cUnauthorized copying or scraping is strictly prohibited. © 2026 Zain Mughal', 'color: #888; font-style: italic;');

    // 5. Anti-Debugging Loop (Optional but slows down inspectors)
    setInterval(function() {
        // This will pause the execution if the dev tools are open
        // (function() { (function a() { debugger; a(); }()) }());
    }, 1000);

})();
