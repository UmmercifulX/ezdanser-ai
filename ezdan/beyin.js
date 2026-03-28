// Görüntüdeki API Anahtarın
const API_KEY = "AIzaSyB4wrzwJ7D4JZPRYWr95clGjo1u_brJZYU"; 

const sendBtn = document.getElementById('sendBtn');
const userInput = document.getElementById('userInput');
const chatDisplay = document.getElementById('chatDisplay');

async function getAIResponse(prompt) {
    // 404 hatasını önlemek için URL yapısını buradaki gibi koru
    const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" + API_KEY;
    
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
        })
    });

    if (!response.ok) throw new Error("Bağlantı Hatası!");
    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
}

function addMessage(text, isUser) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${isUser ? 'user-message' : 'ai-message'}`;
    msgDiv.innerHTML = text.replace(/\n/g, "<br>");
    chatDisplay.appendChild(msgDiv);
    chatDisplay.scrollTop = chatDisplay.scrollHeight;
}

sendBtn.addEventListener('click', async () => {
    const text = userInput.value.trim();
    if (!text) return;

    addMessage(text, true);
    userInput.value = "";

    const loadingMsg = document.createElement('div');
    loadingMsg.className = 'message ai-message';
    loadingMsg.innerText = "Ezdanşer düşünüyor...";
    chatDisplay.appendChild(loadingMsg);

    try {
        const reply = await getAIResponse(text);
        loadingMsg.remove();
        addMessage(reply, false);
    } catch (e) {
        loadingMsg.innerText = "Hata: Bağlantı kurulamadı!";
    }
});

// Enter tuşu ile gönderim
userInput.onkeydown = (e) => { if(e.key === 'Enter') sendBtn.click(); };