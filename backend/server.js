const express = require('express');
const cors = require('cors');

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());

// "Banco de dados" em memória
let pessoas = [];
let idAtual = 1;

// Rota de teste
app.get('/', (req, res) => {
  res.send('API rodando 🚀');
});

// 📌 POST - Criar pessoa
app.post('/pessoa', (req, res) => {
  const { nome, email, dataNascimento } = req.body;

  if (!nome || !email || !dataNascimento) {
    return res.status(400).json({ mensagem: 'Todos os campos são obrigatórios' });
  }

  const novaPessoa = {
    id: idAtual++,
    nome,
    email,
    dataNascimento
  };

  pessoas.push(novaPessoa);

  res.status(201).json(novaPessoa);
});

// 📌 GET - Listar todas
app.get('/pessoas', (req, res) => {
  res.json(pessoas);
});

// 📌 GET - Buscar por ID
app.get('/pessoa/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const pessoa = pessoas.find(p => p.id === id);

  if (!pessoa) {
    return res.status(404).json({ mensagem: 'Pessoa não encontrada' });
  }

  res.json(pessoa);
});

// 📌 PUT - Atualizar pessoa
app.put('/pessoa/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, email, dataNascimento } = req.body;

  const pessoa = pessoas.find(p => p.id === id);

  if (!pessoa) {
    return res.status(404).json({ mensagem: 'Pessoa não encontrada' });
  }

  // Atualização parcial (melhor prática)
  pessoa.nome = nome ?? pessoa.nome;
  pessoa.email = email ?? pessoa.email;
  pessoa.dataNascimento = dataNascimento ?? pessoa.dataNascimento;

  res.json(pessoa);
});

// 📌 DELETE - Remover pessoa
app.delete('/pessoa/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const index = pessoas.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: 'Pessoa não encontrada' });
  }

  pessoas.splice(index, 1);

  res.json({ mensagem: 'Pessoa removida com sucesso' });
});

// 🚀 Start do servidor
app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});