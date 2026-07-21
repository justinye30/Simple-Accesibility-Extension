document.addEventListener('DOMContentLoaded', function() {
    var bgColorPicker = document.getElementById('bgColorPicker');
    var textColorPicker = document.getElementById('textColorPicker');
    var changeColorButton = document.getElementById('changeColor');
    var speakButton = document.getElementById('speakButton');
    var stopButton = document.getElementById('stopButton');
    var highlightTextButton = document.getElementById('highlightText');
    var readModeButton = document.getElementById('readMode');
    var removeReadModeButton = document.getElementById('removeReadMode');
    var fontSizeSlider = document.getElementById('fontSizeSlider');
    var currentTabId; // Track the active tab ID

    // Retrieve last chosen colors from storage and set the color pickers
    chrome.storage.sync.get(['bgColor', 'textColor'], function(result) {
        bgColorPicker.value = result.bgColor || '#ffffff'; // Default to white if not found
        textColorPicker.value = result.textColor || '#000000'; // Default to black if not found
    });

    // Event listener for the "Change Color" button
    changeColorButton.addEventListener('click', function() {
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            var activeTab = tabs[0];
            // Save the chosen colors to storage
            chrome.storage.sync.set({
                bgColor: bgColorPicker.value,
                textColor: textColorPicker.value
            });

            // Send the color values to the content script
            chrome.tabs.sendMessage(activeTab.id, {
                bgColor: bgColorPicker.value,
                textColor: textColorPicker.value
            });
        });
    });

    // Event listener for the "Speak" button
    speakButton.addEventListener('click', function() {
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            var activeTab = tabs[0];
            currentTabId = activeTab.id;
            chrome.tabs.sendMessage(currentTabId, { speakText: true });
        });
    });

    // Event listener for the "Stop" button
    stopButton.addEventListener('click', function() {
        if (currentTabId) {
            chrome.tabs.sendMessage(currentTabId, { stopAudio: true });
        }
    });

    // Event listener for the highlighter button
    highlightTextButton.addEventListener('click', function() {
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            var activeTab = tabs[0];
            chrome.tabs.sendMessage(activeTab.id, { highlightSelectedText: true });
        });
    });

    // Event listener for the read mode button
    readModeButton.addEventListener('click', function() {
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            var activeTab = tabs[0];
            chrome.tabs.sendMessage(activeTab.id, { addReadMode: true });
        });
    });

    // Event listener for removing read mode 
    removeReadModeButton.addEventListener('click', function() {
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            var activeTab = tabs[0];
            chrome.tabs.sendMessage(activeTab.id, { removeReadMode: true });
        });
    });

    // Event listener for the font slider
    fontSizeSlider.addEventListener('input', function() {
        var fontSizeValue = fontSizeSlider.value;
        chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
            var activeTab = tabs[0];
            chrome.tabs.sendMessage(activeTab.id, { changeFontSize: fontSizeValue });
        });
    });
});