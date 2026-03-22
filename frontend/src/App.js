import { useEffect, useState } from "react";

function App() {
  const [pessoas, setPessoas] = useState([]);

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:3000/pessoas")
      .then(res => res.json())
      .then(data => setPessoas(data))
      .catch(err => console.error(err));
  }, []);

  // 🔴 DELETAR
  const deletarPessoa = (id) => {
    fetch(`http://127.0.0.1:3000/pessoa/${id}`, {
      method: "DELETE"
    })
      .then(() => {
        setPessoas(pessoas.filter(p => p.id !== id));
      })
      .catch(err => console.error(err));
  };

  // 🟢 ADICIONAR
  const adicionarPessoa = (e) => {
    e.preventDefault();

    fetch("http://127.0.0.1:3000/pessoa", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nome,
        email,
        dataNascimento
      })
    })
      .then(res => res.json())
      .then(novaPessoa => {
        setPessoas([...pessoas, novaPessoa]);
        setNome("");
        setEmail("");
        setDataNascimento("");
      })
      .catch(err => console.error(err));
  };

  return (
    <div style={{
  padding: 20,
  maxWidth: 600,
  margin: "auto",
  fontFamily: "Arial"
}}>
  
      <h1>Lista de Pessoas</h1>

      {/* FORMULÁRIO */}
      <form onSubmit={adicionarPessoa} style={{ marginBottom: 20 }}>
        <h2>Adicionar Pessoa</h2>

        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="date"
          value={dataNascimento}
          onChange={(e) => setDataNascimento(e.target.value)}
        />

        <button type="submit">Adicionar</button>
      </form>

      {/* LISTA */}
      {pessoas.length === 0 ? (
        <p>Nenhuma pessoa cadastrada</p>
      ) : (
        pessoas.map(p => (
          <div key={p.id} style={{
            border: "1px solid #ccc",
            margin: 10,
            padding: 10,
            borderRadius: 8
          }}>
            <p><strong>Nome:</strong> {p.nome}</p>
            <p><strong>Email:</strong> {p.email}</p>
            <p><strong>Nascimento:</strong> {p.dataNascimento}</p>

            <button onClick={() => deletarPessoa(p.id)}>
              Deletar
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;