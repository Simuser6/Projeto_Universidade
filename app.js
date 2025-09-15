const express = require("express");
const sql = require("mssql");


const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("."));

// Configuração do banco
const config = {
  server: "localhost",
  database: "bd_aula3",
  user: "sa",
  password: "123456",
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
};

// Conectar ao banco
async function connectDB() {
  try {
    await sql.connect(config);
    console.log("Conectado ao SQL Server!");
  } catch (err) {
    console.error("Erro:", err);
  }
}

connectDB();

// =============================================
// APIs BACKEND
// =============================================

// GET - Listar clientes
app.get("/api/clientes", async (req, res) => {
  try {
    const result = await sql.query(
      "SELECT * FROM cliente ORDER BY nome_cliente"
    );
    res.json(result.recordset);
  } catch (err) {
    res.status(500).json({ error: "Erro ao buscar clientes" });
  }
});

// POST - Criar cliente
app.post("/api/clientes", async (req, res) => {
  try {
    const { nome_cliente } = req.body;

    if (!nome_cliente) {
      return res.status(400).json({ error: "Nome é obrigatório" });
    }

    const result =
      await sql.query`INSERT INTO cliente (nome_cliente) VALUES (${nome_cliente}); SELECT SCOPE_IDENTITY() as id`;

    res.status(201).json({
      id_cliente: result.recordset[0].id,
      nome_cliente: nome_cliente,
      message: "Cliente criado com sucesso",
    });
  } catch (err) {
    res.status(500).json({ error: "Erro ao criar cliente" });
  }
});

// PUT - Atualizar cliente
app.put("/api/clientes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nome_cliente } = req.body;

    if (!nome_cliente) {
      return res.status(400).json({ error: "Nome é obrigatório" });
    }

    const result =
      await sql.query`UPDATE cliente SET nome_cliente = ${nome_cliente} WHERE id_cliente = ${id}`;

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ error: "Cliente não encontrado" });
    }

    res.json({
      id_cliente: id,
      nome_cliente: nome_cliente,
      message: "Cliente atualizado com sucesso",
    });
  } catch (err) {
    res.status(500).json({ error: "Erro ao atualizar cliente" });
  }
});

// DELETE - Deletar cliente
app.delete("/api/clientes/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const result =
      await sql.query`DELETE FROM cliente WHERE id_cliente = ${id}`;

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ error: "Cliente não encontrado" });
    }

    res.json({ message: "Cliente deletado com sucesso" });
  } catch (err) {
    res.status(500).json({ error: "Erro ao deletar cliente" });
  }
});


// Iniciar servidor
app.listen(3000, () => {
  console.log("Backend rodando na porta 3000");
  console.log("Frontend: http://localhost:3000");
});