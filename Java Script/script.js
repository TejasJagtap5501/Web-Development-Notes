document.addEventListener('DOMContentLoaded', () => {
    const chatHistory = document.getElementById('chat-history');
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const langEnBtn = document.getElementById('lang-en');
    const langMlBtn = document.getElementById('lang-ml');

    let currentLang = 'en';

    // Function to add a message to the chat history
    function addMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);

        const bubbleDiv = document.createElement('div');
        bubbleDiv.classList.add('message-bubble');
        bubbleDiv.innerText = text;

        messageDiv.appendChild(bubbleDiv);
        chatHistory.appendChild(messageDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight; // Auto-scroll to the bottom
    }

    // Handle form submission
    chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const userQuery = userInput.value.trim();
        if (userQuery === '') return;

        addMessage('user', userQuery);
        userInput.value = '';

        // In a real application, you would send this query to your backend API.
        // For this example, we'll simulate a response.
        const response = await getBotResponse(userQuery);
        addMessage('ai', response);
    });

    // Simulate AI response based on language and query
    async function getBotResponse(query) {
        // This is where you would call your backend (e.g., a Python Streamlit or Flask app)
        // using `fetch()` or `axios`.
        // The backend would handle the RAG pipeline (Retrieval + LLM Generation).

        // Placeholder logic
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay

        if (currentLang === 'ml') {
            if (query.includes('റബ്ബർ')) {
                return 'റബ്ബർ ഇലപ്പുള്ളി രോഗം നിയന്ത്രിക്കാൻ കോപ്പർ ഫംഗിസൈഡ് ഉപയോഗിക്കുക. അടുത്ത 7 ദിവസത്തേക്ക് മഴ പെയ്യാൻ സാധ്യതയുണ്ട്, അതിനാൽ മഴയ്ക്ക് ശേഷം പ്രയോഗിക്കുന്നത് പരിഗണിക്കുക.';
            } else if (query.includes('കാലാവസ്ഥ')) {
                return 'കാലാവസ്ഥാ പ്രവചനം പറയുന്നത് അടുത്ത 3 ദിവസത്തേക്ക് തെളിഞ്ഞ കാലാവസ്ഥ ആയിരിക്കുമെന്നാണ്.';
            } else {
                return 'നിങ്ങളുടെ ചോദ്യം എനിക്ക് മനസ്സിലായില്ല. കൂടുതൽ വിവരങ്ങൾ നൽകുക.';
            }
        } else {
            if (query.toLowerCase().includes('rubber')) {
                return 'To control rubber leaf spot disease, use copper fungicide. The rain forecast for the next 7 days indicates that you should apply it after the rain.';
            } else if (query.toLowerCase().includes('weather')) {
                return 'The weather forecast for the next 3 days is clear and sunny.';
            } else {
                return 'I am sorry, I did not understand your query. Please provide more details.';
            }
        }
    }

    // Handle language selection
    langEnBtn.addEventListener('click', () => {
        langEnBtn.classList.add('active');
        langMlBtn.classList.remove('active');
        currentLang = 'en';
        userInput.placeholder = "Type your query...";
        chatHistory.innerHTML = `<div class="message ai-message"><div class="message-bubble">Hello! I'm your AI-powered farming assistant. How can I help you today?</div></div>`;
    });

    langMlBtn.addEventListener('click', () => {
        langMlBtn.classList.add('active');
        langEnBtn.classList.remove('active');
        currentLang = 'ml';
        userInput.placeholder = "നിങ്ങളുടെ ചോദ്യം ടൈപ്പ് ചെയ്യുക...";
        chatHistory.innerHTML = `<div class="message ai-message"><div class="message-bubble">ഹലോ! ഞാൻ നിങ്ങളുടെ AI-പവർഡ് കാർഷിക സഹായിയാണ്. ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കും?</div></div>`;
    });
});