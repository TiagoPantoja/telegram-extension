console.log("Content script loaded, injecting payload");

const s = document.createElement('script');

s.src = chrome.runtime.getURL('injected.js');

s.onload = function() {
    this.remove();
    console.log("Payload injected successfully");
};

(document.head || document.documentElement).appendChild(s);