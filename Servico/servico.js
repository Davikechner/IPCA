import colecaoIpca from "../Dados/dados.js";

export const buscarIpca = () => colecaoIpca;

export const buscarIpcaPorAno = (ano) => {
    return colecaoIpca.filter(item => item.ano === ano);
};

export const buscarIpcaPorMes = (mes) => {
    return colecaoIpca.filter(item => item.mes === mes);
};

export const buscarIpcaPorAnoEMes = (ano, mes) => {
    return colecaoIpca.find(item => item.ano === ano && item.mes === mes);
};
