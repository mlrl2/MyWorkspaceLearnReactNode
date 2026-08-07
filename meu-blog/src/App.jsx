import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {

  const [email,setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  
  const [mensagens, setMensagens] = useState([]);
  const [paginaAtual, setPaginaAtual] = useState(1);


  const [mensagensCarregadas, setMensagensCarregadas] = useState(false);
  
  const mensagensPorPagina = 10;

  const emailValido = 
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  useEffect(() => {

    carregarMensagens();

  }, []);

  const handleSubmit = async () => {
  if (!email.trim()) {
    alert("Digite seu email");
    return;
  }

  if (!mensagem.trim()) {
    alert("Digite sua mensagem");
    return;
  }

  if (!emailValido) {
    alert("Digite um email válido");
    return;
  }

  try {

  const response = await axios.post(
    "http://localhost:3000/mensagem",
    {
      email: email,
      mensagem: mensagem
    }
  );

  alert("Mensagem enviada!");
  await carregarMensagens();
  console.log(response.data);

} catch (error) {

  console.error(error);

  alert("Erro ao enviar");
}
};

//Reading

const carregarMensagens = async () => {

  try {

    const response = await axios.get(
      "http://localhost:3000/mensagens"
    );

    console.log(response.data);

    setMensagens(response.data);

  } catch (error) {

    console.error(error);

  }
};

//Deleting
const deleteMessage = async (id) => {
  try {
  await axios.delete(
    `http://localhost:3000/mensagens/${id}`
  );
  
  alert("Mensagem excluída!");
  await carregarMensagens();

} catch (error) {

  console.error(error);

  alert("Erro ao excluir");
}
};

//Editing

const editmensagem = async (id) => {
  const novaMensagem = prompt("Digite a nova mensagem:");

  if (!novaMensagem) {
    alert("Mensagem não pode ser vazia");
    return;
  }

  try {
    await axios.put(
      `http://localhost:3000/mensagens/${id}`,
      {
        mensagem: novaMensagem
      }
    );

    alert("Mensagem editada!");
    await carregarMensagens();

  } catch (error) {

    console.error(error);

    alert("Erro ao editar mensagem");
  }
};
const indiceUltimaMensagem = paginaAtual * mensagensPorPagina;
const indicePrimeiraMensagem = indiceUltimaMensagem - mensagensPorPagina;

const mensagensDaPagina = mensagens.slice(
  indicePrimeiraMensagem,
  indiceUltimaMensagem
);

const totalPaginas = Math.ceil(mensagens.length / mensagensPorPagina);
//Rendering
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      <h1>Olá visitante!</h1>

      <div>
        <label title="Adicione seu email">
        Quem é você?
        </label>

        <br />

        <input
          type="email"
          placeholder="Digite seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <br />

      <div>
        <label>Deixe sua mensagem:</label>

        <br />

        <textarea
          rows="8"
          cols="50"
          placeholder="Digite sua mensagem"
          maxLength="1000"
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}

        />
        <p>
          {mensagem.length}/1000 caracteres 
        </p>
      </div>

      <button onClick={handleSubmit}>
        Enviar
      </button>
      <hr />
            <br />

      <h2>Mensagens enviadas</h2>

      {
      mensagensDaPagina.map((item) => (

        <div
          key={item.Id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px"
          }}
        >

          <h4>{item.Email}</h4>

          <p>{item.Mensagem}</p>

          <button
            onClick={() => deleteMessage(item.Id)}
          >
            Excluir
          </button>
          
          <button
            onClick={() => editmensagem(item.Id)}
          >
            Editar
          </button>

        </div>
        

      ))
    }
     <div style={{ marginTop: "20px" }}>
      <button
        onClick={() => setPaginaAtual(paginaAtual - 1)}
        disabled={paginaAtual === 1}
      >
        Anterior
      </button>

      <span style={{ margin: "0 10px" }}>
        Página {paginaAtual} de {totalPaginas}
      </span>

      <button
        onClick={() => setPaginaAtual(paginaAtual + 1)}
        disabled={paginaAtual === totalPaginas}
      >
        Próxima
      </button>
    </div> 
  </div>

  )
}

export default App

  

