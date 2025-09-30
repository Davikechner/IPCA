import express from "express";
import {
    buscarIpca,
    buscarIpcaPorAno,
    buscarIpcaPorMes,
    buscarIpcaPorAnoEMes
} from "./Servico/servico.js";

const app = express();
const PORT = 8080;

app.get("/ipca", (req, res) => {
    const { ano, mes } = req.query;

    if (ano && mes) {
        const resultado = buscarIpcaPorAnoEMes(parseInt(ano), parseInt(mes));
        return resultado
            ? res.json(resultado)
            : res.status(404).json({ erro: "Nenhum dado encontrado para o ano e mês especificados." });
    }

    if (ano) {
        const resultado = buscarIpcaPorAno(parseInt(ano));
        return resultado.length > 0
            ? res.json(resultado)
            : res.status(404).json({ erro: `Nenhum dado encontrado para o ano ${ano}` });
    }

    const dados = buscarIpca();
    res.json(dados);
});

app.get("/ipca/mes/:mes", (req, res) => {
    const mes = parseInt(req.params.mes);
    const resultado = buscarIpcaPorMes(mes);

    if (resultado.length > 0) {
        res.json(resultado);
    } else {
        res.status(404).json({ erro: `Nenhum dado encontrado para o mês ${mes}` });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor IPCA rodando na portaaa ${PORT}`);
});
