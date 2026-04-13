const express = require('express');
const app = express();

app.use(express.json());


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


function validarFilme(filme) {
    if (!filme.titulo) return "Título obrigatório";
    if (!filme.diretor) return "Diretor obrigatório";
    if (!filme.ano) return "Ano obrigatório";
    return null;
}

app.get('/filmes', (req, res) => {
    res.status(200).json(filmes);
});


app.get('/filmes/:id', (req, res) => {
    const filme = filmes.find(f => f.id == req.params.id);

    if (!filme) {
        return res.status(404).json({ erro: "Filme não encontrado" });
    }

    res.json(filme);
});

// POST
app.post('/filmes', (req, res) => {
    const erro = validarFilme(req.body);
    if (erro) return res.status(400).json({ erro });

    const novo = {
        id: filmes.length + 1,
        ...req.body
    };

    filmes.push(novo);

    res.status(201).json(novo);
});

// PUT
app.put('/filmes/:id', (req, res) => {
    const filme = filmes.find(f => f.id == req.params.id);
    if (!filme) return res.status(404).json({ erro: "Não encontrado" });

    const erro = validarFilme(req.body);
    if (erro) return res.status(400).json({ erro });

    filme.titulo = req.body.titulo;
    filme.diretor = req.body.diretor;
    filme.ano = req.body.ano;

    res.json(filme);
});

// DELETE
app.delete('/filmes/:id', (req, res) => {
    const index = filmes.findIndex(f => f.id == req.params.id);

    if (index === -1) {
        return res.status(404).json({ erro: "Não encontrado" });
    }

    filmes.splice(index, 1);

    res.json({ mensagem: "Removido com sucesso" });
});

// SERVIDOR
app.listen(3000, () => {
    console.log("Rodando em http://localhost:3000");
});