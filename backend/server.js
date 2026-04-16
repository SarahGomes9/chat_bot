const express = require('express'); 
const cors = require('cors'); 
const app = express();

app.use(cors()); 
app.use(express.json()); 

let mensagens = []; 

const gerarRespostaBot = (texto) => {
    const msg = texto.toLowerCase();
    if (msg.includes("oi") || msg.includes("olá")) {
        return "Olá! Como posso ajudar?";
    }
    if (msg.includes("erro")) {
        return "Tente reiniciar ou verificar sua conexão.";
    }
    if (msg.includes("obrigado")) {
        return "De nada! Estou aqui para ajudar.";
    }
    return "Desculpe, não entendi. Pode repetir?";
};

app.get('/chat', (req, res) => {
    res.json(mensagens);
});

app.post('/chat', (req, res) => {
    const { usuario, texto } = req.body;

    if (!texto || texto.trim() === "") {
        return res.status(400).json({ erro: "A mensagem não pode estar vazia." });
    }

    const novaMensagem = { id: Date.now(), usuario, texto, data: new Date() };
    mensagens.push(novaMensagem);

    const respostaBot = {
        id: Date.now() + 1,
        usuario: "Bot 🤖",
        texto: gerarRespostaBot(texto),
        data: new Date()
    };
    mensagens.push(respostaBot);

    res.status(201).json(respostaBot);
});

const PORT = 3000;
if (require.main === module) {
    app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
}
module.exports = app;