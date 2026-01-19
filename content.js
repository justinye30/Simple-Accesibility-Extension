var currentSpeechSynthesisUtterance;
var readMode;
var currentTabId;
var dim;
var readLine;

chrome.runtime.onMessage.addListener(
    function(request, sender, sendResponse) {
        // Check if the message includes background color and text color
        if (request.bgColor) {
            document.body.style.backgroundColor = request.bgColor;
      
            var allTextElements = document.querySelectorAll('p, span, h1, h2, h3, h4, h5, h6, a, li, td, th, div, span, b, i, strong, em, small, sub, sup, mark, del, ins, code, kbd, samp, var, cite, abbr, q, address');
      
            for (var j = 0; j < allTextElements.length; j++) {
                allTextElements[j].style.color = request.textColor;
            }
        }
      
        // Check if the message is a request to speak text
        if (request.speakText && !currentSpeechSynthesisUtterance) {
            var textToSpeak = getTextToSpeak();
            currentSpeechSynthesisUtterance = speakText(textToSpeak);
        }
      
        // Check if the message is a request to stop audio
        if (request.stopAudio) {
            stopSpeaking();
        }

        // Check if the message is a request to highlight text
        if (request.highlightSelectedText) {
            highlightSelectedText();
        }

        if (request.addReadMode) {
            addReadMode();
        }
        
        if (request.removeReadMode) {
            removeReadMode();
        }

        // Check if the message is a request to change font size
        if (request.changeFontSize) {
            changeFontSize(request.changeFontSize);
        }
    }
);

// Function to get the text content of the entire body
function getTextToSpeak() {
    var paragraphs = document.querySelectorAll('p');
    var textToSpeak = '';

    for (var i = 0; i < paragraphs.length; i++) {
        textToSpeak += paragraphs[i].innerText + '\n';
    }

    return textToSpeak;
}
  
// Function to speak the provided text
function speakText(text) {
    var speechSynthesisUtterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(speechSynthesisUtterance);
    return speechSynthesisUtterance;
}
  
// Function to stop the current speech
function stopSpeaking() {
    if (currentSpeechSynthesisUtterance) {
        speechSynthesis.cancel();
        currentSpeechSynthesisUtterance = null;
    }
}

// Function to hightlight text
function highlightSelectedText() {
    // Get selected text
    var selection = window.getSelection();
    var selectedText = selection.toString().trim();

    if (selectedText !== '') {
        var range = selection.getRangeAt(0);

        // Create a new span element with a yellow background
        var span = document.createElement('span');
        span.style.backgroundColor = 'skyblue';
        span.innerHTML = 'span { display: inline !important; background-color: skyblue !important; }';
        range.surroundContents(span);
    }
}

// Function to turn on read mode
function addReadMode() {

    // Add element to dim the background
    dim = document.createElement('div');
    dim.style.width = '100%';
    dim.style.height = '100%';
    dim.style.position = 'fixed';
    dim.style.top = '0';
    dim.style.left = '0';
    dim.style.backgroundColor = 'black';
    dim.style.opacity = '0.5'; 
    dim.style.zIndex = '9999';
    dim.style.pointerEvents = 'none';

    // Add white reading line
    readLine = document.createElement('div');
    readLine.style.width = '100%';
    readLine.style.height = '70px';
    readLine.style.position = 'fixed';
    readLine.style.top = '0';
    readLine.style.left = '0';
    readLine.style.backgroundColor = 'white';
    readLine.style.opacity = '0.2'; 
    readLine.style.zIndex = '99999';
    readLine.style.pointerEvents = 'none';

    document.body.appendChild(dim);
    document.body.appendChild(readLine);

    // Add event listener to track mouse movement
    document.addEventListener('mousemove', function(event) {
        handleMouseMove(event, readLine);
    });
}

// Function to move the reading line
function handleMouseMove(event, readLine) {
    // Update the top position of the rectangle based on mouse y-coordinate
    readLine.style.top = (event.clientY - 25) + 'px';
}

// Function to turn off read mode
function removeReadMode() {
    document.body.removeChild(dim);
    dim = null;
    document.body.removeChild(readLine);
    readLine = null;
}

// Function to change font size
function changeFontSize(newFontSize) {
    var allTextElements = document.querySelectorAll('p, span, h1, h2, h3, h4, h5, h6, a, li, td, th, div, span, b, i, strong, em, small, sub, sup, mark, del, ins, code, kbd, samp, var, cite, abbr, q, address');

    for (var j = 0; j < allTextElements.length; j++) {
        allTextElements[j].style.fontSize = newFontSize + 'px';
    }
}