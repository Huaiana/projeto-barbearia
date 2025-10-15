import { Barbeiro } from "../model/Barbeiro";

export class BarbeiroService {
    lista: Barbeiro[] = [];

    constructor(public armazenamento:Barbeiro[]) {
        this.lista = armazenamento;
    }

    createBarbeiro(barbeiro: {
        nome: string;
        diasTrabalho: string;
        horaInicio: string;
        HoraFim: string;
    }): Barbeiro {
        const uuid = crypto.randomUUID();
        const barbeiroCreated = new Barbeiro(
            uuid,
            barbeiro.nome,
            barbeiro.diasTrabalho,
            barbeiro.horaInicio,
            barbeiro.HoraFim
        );
        this.lista.push(barbeiroCreated);
        return barbeiroCreated;
    }

    getBarbeiro(): B][] {
        return this.lista;
    }
}