const express = require("express");
const cors = require("cors");

const { sql, config } = require("./db");

const app = express();


app.use(cors());
app.use(express.json());

app.post("/mensagem", async (req, res) => {
    try {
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

        if (mensagem.length > 1000) {
            return res.status(400).json({
                erro: "Mensagem deve ter no máximo 1000 caracteres"
            });
        }

        const pool = await sql.connect(config);

        await pool.request()
            .input("Email", sql.VarChar(255), email)
            .input("Mensagem", sql.VarChar(1000), mensagem)
            .query(`
                INSERT INTO dbo.Mensagens
                (
                    Email,
                    Mensagem
                )
                VALUES
                (
                    @Email,
                    @Mensagem
                )
            `);

        return res.status(200).json({
            sucesso: true,
            mensagem: "Mensagem salva no banco!"
        });

    } catch (error) {
        console.error("Erro ao salvar no banco:", error);

        return res.status(500).json({
            erro: "Erro ao salvar no banco"
        });
    }
});

//Reading
app.get("/mensagens", async (req, res) => {

    try {

        const pool = await sql.connect(config);

        const resultado = await pool.request()
            .query(`
                SELECT *
                FROM dbo.Mensagens
                ORDER BY Id DESC
            `);

        return res.json(resultado.recordset);

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: "Erro ao buscar mensagens"
        });
    }
});


//Delete
app.delete("/mensagens/:id", async (req, res) => {
    const { id } = req.params;
    try {

        const pool = await sql.connect(config);

        const resultado = await pool.request()
        .input("Id", sql.Int, id)    
        .query(`
                DELETE
                FROM dbo.Mensagens
                WHERE Id = @Id
            `);
        return res.status(200).json({
            sucesso: true,
            mensagem: "Mensagem excluída"
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: "Erro ao apagar mensagem"
        });
    }
});

//Editing
app.put("/mensagens/:id", async (req, res) => {
    const { id } = req.params;
    const { mensagem } = req.body;

    if (!mensagem) {
        return res.status(400).json({
            erro: "Mensagem obrigatória"
        });
    }

    try {
        const pool = await sql.connect(config);

        const resultado = await pool.request()
            .input("Id", sql.Int, id)
            .input("Mensagem", sql.VarChar(1000), mensagem)
            .query(`
                UPDATE dbo.Mensagens
                SET Mensagem = @Mensagem
                WHERE Id = @Id
            `);

        return res.status(200).json({
            sucesso: true,
            mensagem: "Mensagem editada"
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            erro: "Erro ao editar mensagem"
        });
    }
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});