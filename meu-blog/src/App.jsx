import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import axios from 'axios'

function App() {

  const [email,setEmail] = useState("");
  const emailValido = 
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  ``
  const [mensagem,setmensagem]= useState("");
  const handleSubmit = async () => {

  if (!email.trim()) {
    alert("Digite seu email");
    return;
  }

  if (!mensagem.trim()) {
    alert("Digite sua mensagem");
    return;
  }

  const emailValido =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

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

  console.log(response.data);

} catch (error) {

  console.error(error);

  alert("Erro ao enviar");
}
};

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
          onChange={(e) => setmensagem(e.target.value)}

        />
        <p>
          {mensagem.length}/1000 caracteres 
        </p>
      </div>

      <br />
      <button onClick={handleSubmit}>
          Enviar     
      </button>
      

    </div>
  )
}

export default App

  

