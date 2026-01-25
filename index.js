// const { getChatResponse } = require('./src/services/chatBot');

// async function main() {
//     const prompt = 'What is the capital of India?';
//   const result = await getChatResponse(prompt);
//   console.log(result);
// }

// main();


// ************ above code is for testing the chatBot service independently ************ //

//************* below code is for chat bot UI integration      */





module.exports = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Javed's Chat-Bot</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
      body { background-color: #f8f9fa; }
      #messages { height: 70vh; overflow-y: auto; padding: 1rem; }
      .chat-bubble { padding: 0.75rem 1rem; border-radius: 1rem; margin-bottom: 0.5rem; max-width: 75%; }
      .user-message { background-color: #0d6efd; color: #fff; margin-left: auto; }
      .bot-message { background-color: #e9ecef; color: #212529; margin-right: auto; }
      .message-time { font-size: 0.7rem; color: #6c757d; text-align: right; margin-top: 0.2rem; }
      #chatForm { position: sticky; bottom: 0; background-color: #fff; padding-top: 0.5rem; }
    </style>
  </head>
  <body>
    <div class="container py-4">
      <div class="row justify-content-center">
        <div class="col-12 col-md-8 col-lg-6">
          <div class="card shadow">
            <div class="card-header bg-primary text-white">
              <h5 class="mb-0">Javed's AI Chat-Bot</h5>
              <small>Type a message and press Enter or Send</small>
            </div>
            <div id="messages" class="card-body bg-light d-flex flex-column"></div>
            <div class="card-footer border-0">
              <form id="chatForm" class="d-flex gap-2">
                <input id="messageInput" type="text" class="form-control" placeholder="Type your message..." autocomplete="off" />
                <button type="submit" class="btn btn-primary">Send</button>
              </form>
              <div id="alertContainer" class="mt-2"></div>
              <div class="mt-2"><span id="connectionBadge" class="badge bg-secondary">Idle</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
    <script>
      (function () {
        const apiPath = '/ChatBot/chat';
        const messagesEl = document.getElementById('messages');
        const form = document.getElementById('chatForm');
        const input = document.getElementById('messageInput');
        const alertContainer = document.getElementById('alertContainer');
        const connectionBadge = document.getElementById('connectionBadge');

        function scrollToBottom() {
          messagesEl.scrollTop = messagesEl.scrollHeight;
        }

        function showAlert(type, text, timeout = 4000) {
          alertContainer.innerHTML = '';
          const wrapper = document.createElement('div');
          wrapper.innerHTML = '<div class="alert alert-' + type + ' py-2 mb-0" role="alert">' + text + '</div>';
          alertContainer.appendChild(wrapper);
          if (timeout) setTimeout(() => { wrapper.remove(); }, timeout);
        }

        function appendMessage(text, who = 'bot') {
          const bubble = document.createElement('div');
          bubble.className = 'chat-bubble ' + (who === 'user' ? 'user-message' : 'bot-message');

          const messageText = document.createElement('div');
          messageText.textContent = text;

          const time = document.createElement('div');
          time.className = 'message-time';
          time.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

          bubble.appendChild(messageText);
          bubble.appendChild(time);
          messagesEl.appendChild(bubble);
          scrollToBottom();
        }

        async function sendMessage(messageText) {
          if (!messageText.trim()) {
            showAlert('warning', 'Please enter a message before sending.');
            return;
          }

          appendMessage(messageText, 'user');
          input.value = '';
          connectionBadge.className = 'badge bg-info';
          connectionBadge.textContent = 'Requesting...';

          // Typing indicator
          const typing = document.createElement('div');
          typing.className = 'chat-bubble bot-message';
          typing.textContent = 'Bot is typing...';
          messagesEl.appendChild(typing);
          scrollToBottom();

          try {
            const res = await fetch(apiPath, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ prompt: messageText })
            });

            if (!res.ok) throw new Error('API returned status ' + res.status);
            const data = await res.json();
            const botReply = data.response || '[No response]';

            typing.remove();
            appendMessage(botReply, 'bot');

            connectionBadge.className = 'badge bg-success';
            connectionBadge.textContent = 'OK';
          } catch (err) {
            typing.textContent = 'Error: ' + (err.message || 'Unknown');
            connectionBadge.className = 'badge bg-danger';
            connectionBadge.textContent = 'Error';
            console.error('Chat error:', err);
          }
        }

        form.addEventListener('submit', (e) => {
          e.preventDefault();
          sendMessage(input.value);
        });

        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            form.requestSubmit();
          }
        });

        // Initial greeting
        appendMessage("Hello! I'm Javed's Chat-Bot. Ask me anything.", 'bot');
      })();
    </script>
  </body>
</html>`;
