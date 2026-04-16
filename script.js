const api_url = 'http://localhost:3000/chat';
const chatDiv = document.getElementById('mensagens');

window.onload = () => {
    const historico = JSON.parse(localStorage.getItem('chat_historico')) || [];
    historico.forEach(msg => renderizarMensagem(msg));
};

async function enviarMensagem() {
    const input = document.getElementById('texto');
    const texto = input.value;
    if (!texto) return;

    const msgUsuario = { usuario: "Você", texto: texto };
    renderizarMensagem(msgUsuario);
    salvarNoLocalStorage(msgUsuario);
    input.value = "";

    try {
        const response = await fetch(api_url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(msgUsuario)
        });
        
        const data = await response.json();
        if (response.ok) {
            renderizarMensagem(data);
            salvarNoLocalStorage(data);
        } else {
            alert(data.erro);
        }
    } catch (err) {
        console.error("Erro ao conectar com a API", err);
    }
}

function renderizarMensagem(msg) {
    const div = document.createElement('div');
    div.className = `msg ${msg.usuario === 'Você' ? 'user' : 'bot'}`;
    div.innerHTML = `<strong>${msg.usuario}:</strong> ${msg.texto}`;
    chatDiv.appendChild(div);
    chatDiv.scrollTop = chatDiv.scrollHeight; // Rola para o final
}

function salvarNoLocalStorage(msg) {
    const historico = JSON.parse(localStorage.getItem('chat_historico')) || [];
    historico.push(msg);
    localStorage.setItem('chat_historico', JSON.stringify(historico));
}