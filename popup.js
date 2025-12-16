document.getElementById("speedSlider").addEventListener("input", (e) => {
    document.getElementById("speedValue").textContent = e.target.value;
});

document.getElementById("start").addEventListener("click", async () => {
    const speed = Number(document.getElementById("speedSlider").value);

    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ["content.js"]
    });

    chrome.tabs.sendMessage(tab.id, { action: "start", speed });
});

document.getElementById("stop").addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    chrome.tabs.sendMessage(tab.id, { action: "stop" });
});
