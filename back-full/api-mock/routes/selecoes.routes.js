import express from 'express';
import conexao from '../infra/conexao.js';

const router = express.Router();

// buscar todas as seleções
router.get("/selecoes", (req, res) => {
  const sql = "select * from selecoes";
  conexao.query(sql, (erro, result) => {
    res.json(result);
  });
});

// buscar selecao por ID
router.get("/selecoes/:id", (req, res) => {
  const id = req.params.id;
  const sql = "SELECT * FROM selecoes where id=?";
  conexao.query(sql, id, (erro, result) => {
    if (erro) {
      return res.status(500).json({ mensage: "Erro ao consultar o banco de dados." });
    }
    if (result.lenght === 0) {
      return res.status(404).json({ mensage: "Nenhuma seleção encontrada!" });
    }
    res.status(200).json(result[0]);
  });
});

// cadastrar novos dados
router.post("/selecoes", (req, res) => {
  const selecao = req.body;
  const sql = "insert into selecoes set?;";
  conexao.query(sql, selecao, () => {
    res.json({ mensage: "Cadastrado com sucesso!" });
  });
});

// Alterando dados cadastrados
router.put("/selecoes/:id", (req,res) =>{
  const id = req.params.id;
  const selecao = req.body;
  const sql = "update selecoes set ? where id= ?";
  conexao.query(sql, [selecao, id], () =>{
    res.json({mensage:"Atualizado com sucesso!"});
  });
});

// deletando dados
router.delete("/selecoes/:id", (req, res) => {
  const id = req.params.id;
  const sql = "delete from selecoes where id=?";
  conexao.query(sql, id, () => {
    res.send("deletado com sucesso!");
  });
});

export default router;