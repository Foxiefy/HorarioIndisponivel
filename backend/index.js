import express from "express";
import mysql from "mysql2/promise";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const db = await mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "escola"
});

app.get("/horarios", async (req, res) => {
  const [rows] = await db.query("SELECT * FROM horarios");

  const hoje = new Date();
  const horarios = rows.map(h => {
    const inicio = h.dt_inicio_indisp ? new Date(h.dt_inicio_indisp) : null;
    const fim = h.dt_fim_indisp ? new Date(h.dt_fim_indisp) : null;

    // verificar se hoje está no intervalo
    const estaIndisponivel =
      inicio && fim && hoje >= inicio && hoje <= fim ? true : false;

    return { ...h, estaIndisponivel };
  });

  res.json(horarios);
});

app.listen(3000, () => console.log("Servidor rodando na porta 3000"));
