import { Component } from '@angular/core';
import { Cliente } from '../../models/cliente';
import { ClienteService } from '../../services/cliente';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { FormsModule } from '@angular/forms';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-consulta',
  imports: [ CommonModule, NzCardModule, NzInputModule, NzButtonModule, FormsModule, NzFormModule, NzTableModule, NzIconModule ],
  templateUrl: './consulta.html',
  styleUrl: './consulta.scss',
})
export class Consulta {

  // armazena os clientes que irão aparecer em consulta.html
  listaClientes: Cliente[] = [] // variavel : tipo = valor

  // pega o nome digitado no input e joga dentro da funcao para fazer a logica
  nomePesquisado: string = ''

  // injeta o service para que seja possivel utilizar seus metodos 
  constructor( 
    private router: Router,
    private clienteService: ClienteService
  ) {}

  // executa automaticamente ao criar component
  ngOnInit() {
    this.carregarClientes();
  }

  carregarClientes() {
    // a var listaClientes recebe o retorno do pesquisarCLientes no service, se nao informar nome busca todos  
    this.listaClientes = this.clienteService.pesquisarClientes(this.nomePesquisado)
  }

  // usa o objeto cliente para fazer a edicao em qualquer um dos dados
  editarCliente( cliente : Cliente) {
    // navega ate a pagina de cadastro passando id e dados do cliente como parametro 
    this.router.navigate(['cadastro', cliente.id])
  }

  // usa o objeto cliente para excluir todos seus dados 
  excluirCliente( cliente: Cliente ) {
    if ( cliente.id ) {
      // chama o metodo dentro de service que serve para excluir
      this.clienteService.excluir(cliente.id)

      // carrega novamente a lista de cliente
      this.carregarClientes()
    }
  }
}
