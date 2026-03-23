import { v4 as uuid } from 'uuid';

export class Cliente {
    id?: string
    nome?: string 
    email?: string 
    cpf?: string
    dataNascimento?: string
    uf?: string
    municipio?: string

    static novoCliente() {
        // declara a varivel cliente como sendo novo Cliente com as propriedades declaradas
        const cliente = new Cliente();

        // da um universe id para cada cliente criado 
        cliente.id = uuid()

        // retorna cliente para ser usado em outras partes do programa
        return cliente 
    }
}
