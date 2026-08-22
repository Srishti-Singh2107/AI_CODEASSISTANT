const API_KEY = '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';

const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

function addMessage(message, isUser) {
    const messageDiv = document.createElement('div');
    messageDiv.className = isUser ? 'message user-message' : 'message bot-message';
    messageDiv.textContent = message;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
    const message = userInput.value.trim();
    if (message === '') return;
    
    userInput.disabled = true;
    sendBtn.disabled = true;
    sendBtn.textContent = '...';
    
    addMessage(message, true);
    
    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': 'Bearer ' + API_KEY,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model:'llama-3.1-8b-instant',
                messages: [{ role: 'user', content: message }],
                max_tokens: 300
            })
        });
        
        if (!response.ok) {
            throw new Error('API request failed');
        }
        
        const data = await response.json();
        const botMessage = data.choices[0].message.content;
        addMessage(botMessage, false);
        
    } catch (error) {
        addMessage('Error: ' + error.message, false);
        console.error(error);
    }
    
    userInput.value = '';
    userInput.disabled = false;
    sendBtn.disabled = false;
    sendBtn.textContent = 'Send';
    userInput.focus();
}

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') sendMessage();
});