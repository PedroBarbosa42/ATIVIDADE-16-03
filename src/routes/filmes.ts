import {Router, Request, Response} from "express";
import { Filme } from "../models/filme";

const router = Router();

let filmes: Filme[] = [
    {id: 1, titulo: "Estudar Express",diretor: "Felipe", ano: 2015, assistido: false},
    {id: 2, titulo: "Estudar para Prova",diretor: "Pedro", ano: 2016, assistido: false}
];

router.get("/", (req: Request, res: Response) =>{
    res.json(filmes);
});

router.get("/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const filme = filmes.find(t => t.id == id);

    if(!filme) {
        return res.status(404).json({erro: "Filme não encontrada"});
    }

    res.json(filme);
});

router.post("/", (req: Request, res: Response) => {
    const {titulo} = req.body;

    const novafilme: Filme = {
        id: 0,
        titulo: "",
        diretor: "",
        ano: 0,
        assistido: false
    }

    filmes.push(novafilme);
    res.status(201).json(novafilme);
});

router.put("/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const filme = filmes.find(t => t.id == id);

    if(!filme) {
        return res.status(404).json({erro : "Filme não encontrada"});
    }

    const {titulo, assistido} = req.body;

    filme.titulo = titulo ?? filme.titulo,
    filme.assistido = assistido ?? filme.assistido

    res.json(filme);
});

router.delete("/:id", (req: Request, res: Response) => {
    const id = Number(req.params.id);

    filmes = filmes.filter(t => t.id !== id);

    res.json({
        mensagem: "Filme removido"
    });
});

export default router;
