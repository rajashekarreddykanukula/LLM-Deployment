// Grab DOM elements precisely matching index.html
const themeBtn = document.getElementById('themeBtn');
const sendBtn = document.getElementById('sendBtn');
const userInput = document.getElementById('userInput');
const welcomeMessage = document.getElementById('welcomeMessage');
const chatFeed = document.getElementById('chatFeed');
const newChatBtn = document.getElementById('newChatBtn');

// 1. Configure API endpoint based on environment
const isLocal = ['localhost', '127.0.0.1'].includes(
    window.location.hostname
);

const apiUrl = isLocal
    ? 'http://127.0.0.1:8001/api/chat'
    : '/api/chat';

// 2. Toggle Dark/Light Theme Layout
if (themeBtn) {
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
    });
}

// 3. Clear Chat Session
if (newChatBtn) {
    newChatBtn.addEventListener('click', () => {
        chatFeed.innerHTML = '';
        chatFeed.style.display = 'none';

        if (welcomeMessage) {
            welcomeMessage.style.display = 'block';
        }
    });
}

// 4. Functional Chat Message Handler
async function handleSendMessage() {

    const text = userInput.value.trim();

    // Ignore empty inputs
    if (!text) return;

    // Hide welcome message and display chat feed
    if (welcomeMessage) {
        welcomeMessage.style.display = 'none';
    }

    if (chatFeed) {
        chatFeed.style.display = 'flex';
    }

    // Append user message bubble
    const userBubble = document.createElement('div');
    userBubble.classList.add('msg', 'user');
    userBubble.textContent = text;
    chatFeed.appendChild(userBubble);

    // Clear input box
    userInput.value = '';
    chatFeed.scrollTop = chatFeed.scrollHeight;

    // Create placeholder for bot response
    const botBubble = document.createElement('div');
    botBubble.classList.add('msg', 'bot');
    botBubble.textContent = 'Thinking...';

    chatFeed.appendChild(botBubble);
    chatFeed.scrollTop = chatFeed.scrollHeight;

    try {

        // Invoke FastAPI backend
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: text
            })
        });

        // Validate HTTP response
        if (!response.ok) {
            throw new Error(
                `Server returned status ${response.status}`
            );
        }

        // Extract Gemini response
        const data = await response.json();

        botBubble.textContent =
            data.reply || 'No reply field returned from server.';

    } catch (error) {

        console.error('Network Error:', error);

        botBubble.textContent =
            'Error: Could not reach the backend API system.';
    }

    // Scroll to latest message
    chatFeed.scrollTop = chatFeed.scrollHeight;
}

// 5. Bind Send button event
if (sendBtn) {
    sendBtn.addEventListener('click', handleSendMessage);
}

// 6. Bind Enter key event
if (userInput) {
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSendMessage();
        }
    });
}