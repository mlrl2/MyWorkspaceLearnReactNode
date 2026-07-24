const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/mensagem", (req, res) => {

    const { email, mensagem } = req.body;

    console.log("Email recebido:", email);
    console.log("Mensagem recebida:", mensagem);

    if (!email) {
        return res.status(400).json({
            erro: "Email obrigatório"
        });
    }

    if (!mensagem) {
        return res.status(400).json({
            erro: "Mensagem obrigatória"
        });
    }

    return res.status(200).json({
        sucesso: true,
        mensagem: "Dados recebidos com sucesso!"
    });

});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});