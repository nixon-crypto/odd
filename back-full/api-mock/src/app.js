import express from "express";
// import conexao from "../infra/conexao.js";
import selecoesRoutes from "../routes/selecoes.routes.js"

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Olá Copa do Mundo!");
});

app.use(selecoesRoutes);

// rota 404
app.use((req, res) =>{
  res.status(404).json({mensagem:"Rota não encontrada"});
});

export default app;