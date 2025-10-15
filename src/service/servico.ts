import { Servico } from "../model/servico";

export class ServicoService {
    lista: Servico[] = [];

    constructor(public armazenamento: Servico[]) {
        this.lista = armazenamento;
    }
    
    createServico(servico: {
        nome: string;
        preco: string;
        tempoEstimando: number;
    }): Servico {
        const uuid = crypto.randomUUID();
        const servicoCreated = new Servico(
            uuid,
            servico.nome,
            servico.preco,
            servico.tempoEstimando
        );
        this.lista.push(servicoCreated);
        return servicoCreated;
    }

    getServicos(): Servico[] {
        return this.lista;
    }
}
