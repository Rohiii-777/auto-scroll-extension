let scrollInterval = null;

chrome.runtime.onMessage.addListener((msg) => {
    if (msg.action === "start") {
        const speed = msg.speed || 2;

        clearInterval(scrollInterval);
        scrollInterval = setInterval(() => {
            window.scrollBy(0, speed);
        }, 20);
    }

    if (msg.action === "stop") {
        clearInterval(scrollInterval);
    }
});
