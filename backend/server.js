const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

// "Banco de dados" em memória
let pessoas = [];
let idAtual = 1;

// Rota teste
app.get('/', (req, res) => {
  res.send('API rodando 🚀');
});

// POST /pessoa
app.post('/pessoa', (req, res) => {
  const { nome, email, dataNascimento } = req.body;

  const novaPessoa = {
    id: idAtual++,
    nome,
    email,
    dataNascimento
  };

  pessoas.push(novaPessoa);

  res.status(201).json(novaPessoa);
});

app.get('/pessoas', (req, res) => {
  res.json(pessoas);
});

app.get('/pessoa/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const pessoa = pessoas.find(p => p.id === id);

  if (!pessoa) {
    return res.status(404).json({ mensagem: 'Pessoa não encontrada' });
  }

  res.json(pessoa);
});

app.put('/pessoa/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { nome, email, dataNascimento } = req.body;

  const pessoa = pessoas.find(p => p.id === id);

  if (!pessoa) {
    return res.status(404).json({ mensagem: 'Pessoa não encontrada' });
  }

  pessoa.nome = nome ?? pessoa.nome;
  pessoa.email = email ?? pessoa.email;
  pessoa.dataNascimento = dataNascimento ?? pessoa.dataNascimento;

  res.json(pessoa);
});

app.delete('/pessoa/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const index = pessoas.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({ mensagem: 'Pessoa não encontrada' });
  }

  pessoas.splice(index, 1);

  res.json({ mensagem: 'Pessoa removida com sucesso' });
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});
