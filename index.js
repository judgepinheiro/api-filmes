const express = require('express');
const app = express();

// Permite receber JSON no body das requisições
app.use(express.json());

// "Banco de dados" em memória (lista inicial com 10 filmes)
let filmes = [
    { id: 1, titulo: "Interestelar", diretor: "Nolan", ano: 2014 },
    { id: 2, titulo: "Matrix", diretor: "Wachowski", ano: 1999 },
    { id: 3, titulo: "Inception", diretor: "Nolan", ano: 2010 },
    { id: 4, titulo: "Titanic", diretor: "Cameron", ano: 1997 },
    { id: 5, titulo: "Avatar", diretor: "Cameron", ano: 2009 },
    { id: 6, titulo: "Gladiador", diretor: "Scott", ano: 2000 },
    { id: 7, titulo: "Vingadores", diretor: "Marvel", ano: 2012 },
    { id: 8, titulo: "Batman", diretor: "Nolan", ano: 2008 },
    { id: 9, titulo: "Coringa", diretor: "Todd", ano: 2019 },
    { id: 10, titulo: "Shrek", diretor: "DreamWorks", ano: 2001 }
];

// Função para validar os dados do filme
function validarFilme(filme) {
    if (!filme.titulo) return "Título obrigatório";
    if (!filme.diretor) return "Diretor obrigatório";
    if (!filme.ano) return "Ano obrigatório";
    return null;
}

// ================= ROTAS =================

// GET - Lista todos os filmes
app.get('/filmes', (req, res) => {
    res.status(200).json(filmes);
});

// GET - Busca um filme pelo ID
app.get('/filmes/:id', (req, res) => {
    const filme = filmes.find(f => f.id == req.params.id);

    // Se não encontrar, retorna erro 404
    if (!filme) {
        return res.status(404).json({ erro: "Filme não encontrado" });
    }

    res.status(200).json(filme);
});

// POST - Cria um novo filme
app.post('/filmes', (req, res) => {
    // Valida os dados recebidos
    const erro = validarFilme(req.body);

    if (erro) {
        return res.status(400).json({ erro });
    }

    // Cria novo filme
    const novoFilme = {
        id: filmes.length + 1,
        ...req.body
    };

    filmes.push(novoFilme);

    // Retorna 201 (criado)
    res.status(201).json(novoFilme);
});

// PUT - Atualiza um filme existente
app.put('/filmes/:id', (req, res) => {
    const filme = filmes.find(f => f.id == req.params.id);

    // Se não encontrar, retorna erro
    if (!filme) {
        return res.status(404).json({ erro: "Filme não encontrado" });
    }

    // Valida os dados
    const erro = validarFilme(req.body);
    if (erro) {
        return res.status(400).json({ erro });
    }

    // Atualiza os dados
    filme.titulo = req.body.titulo;
    filme.diretor = req.body.diretor;
    filme.ano = req.body.ano;

    res.status(200).json(filme);
});

// DELETE - Remove um filme
app.delete('/filmes/:id', (req, res) => {
    const index = filmes.findIndex(f => f.id == req.params.id);

    // Se não encontrar, retorna erro
    if (index === -1) {
        return res.status(404).json({ erro: "Filme não encontrado" });
    }

    filmes.splice(index, 1);

    res.status(200).json({ mensagem: "Filme removido com sucesso" });
});

// Inicia o servidor
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});
