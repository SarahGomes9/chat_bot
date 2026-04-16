const request = require('supertest');
const app = require('../backend/server');

describe('Testes do Sistema de Chat', () => {
    
    test('Deve enviar uma mensagem e receber resposta do bot', async () => {
        const res = await request(app)
            .post('/chat')
            .send({ usuario: 'Teste', texto: 'oi' });
        
        expect(res.statusCode).toBe(201);
        expect(res.body.texto).toBe('Olá! Como posso ajudar?');
    });

    test('Deve retornar erro para mensagem vazia', async () => {
        const res = await request(app)
            .post('/chat')
            .send({ usuario: 'Teste', texto: '' });
        
        expect(res.statusCode).toBe(400);
        expect(res.body).toHaveProperty('erro');
    });

    test('Deve recuperar o histórico de mensagens', async () => {
        const res = await request(app).get('/chat');
        expect(res.statusCode).toBe(200);
        expect(Array.isArray(res.body)).toBe(true);
    });
});