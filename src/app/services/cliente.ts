import { Injectable } from '@angular/core';
import { Cliente } from '../models/cliente';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {

  constructor ( ) {}

  // propriedades estaticas pertencem a classe como todo e pode ser usada em qualquer instacia 
  static repositorio = 'repositorio_clientes';

  obterStorage(): Cliente[] {
    // pega os dados dentro de localStorage com o nome repositorio_clientes e guarda na var repoClientes
    const repoClientes = localStorage.getItem(ClienteService.repositorio)

    // se existir dados em repoClientes
    if(repoClientes) {
      // vai retornar esses dados em formato Json 
      return JSON.parse(repoClientes)
    }
    // se nao achar nada , retorna array vazio
    return []
  }

  // passa como parametro de pesquisa o nome do cliente e retorna um array de Clientes com aquele nome
  pesquisarClientes( nome: string ) : Cliente[] {
    // pega todos os clientes armazenados
    const clientes = this.obterStorage()

    // se o nome estiver vazio ou digitar somente espaços no input ele vai retornar TODOS os clientes
    if ( !nome || nome.trim() === ''){
      return clientes;
    }

    // percorre o array de clientes atraves de c e veriica se inclui/existe o nome passado com includes(nome.toLowerCase()))
    return clientes.filter( c => c.nome?.toLowerCase().includes(nome.toLowerCase()))
  } // transforma tanto os dados passados quanto o que foi digitado em minusculo e compara

  // o find pode retornar undefined se nao achar nada , ent devemos indicar que o retorno pode ser undefined
  buscarId( id: string) : Cliente | undefined {
    // pega todos os clientes armazenados
    const clientes = this.obterStorage();

    // percorre todos os ids dos clientes e compara com o que foi buscado 
    return clientes.find( c => c.id === id )
  }

  // variavel cliente recebe um objeto do tipo Cliente com suas propriedades 
  salvar( cliente : Cliente) {
    // pega todos os clientes armazenados
    const clientes = this.obterStorage()

    // percorre todos os clientes dentro do storage e compara se ja existe um com aquele id 
    const posicao = clientes.findIndex(c => c.id === cliente.id)

    // caso ja haja aquele id no storage
    if( posicao >= 0){
      // pega aquela posicao dentro do storage e atualiza qualquer info do cliente id, nome, cpf, email etc
      clientes[posicao] = cliente;
    } else {
      // caso nao haja aquele id ele joga um novo cliente dentro do storage
      clientes.push(cliente)
    }

    // pega os clientes novos ou atualizado e da um setItem para adicionar no storage 
    localStorage.setItem(ClienteService.repositorio, JSON.stringify(clientes))
  }

  excluir( id: string ) {
    // pega todos os clientes armazenados
    const clientes = this.obterStorage()


    // percorre o storage e mantém todos exceto o que foi passado na exclusao 
    const clientesRestantes = clientes.filter( cliente => cliente.id !== id)

    // pega todos que ficaram e atualiza o storage
    localStorage.setItem(ClienteService.repositorio, JSON.stringify(clientesRestantes))
  }
}
