import { Component } from '@angular/core';
import { Cliente } from '../../models/cliente';
import { ClienteService } from '../../services/cliente';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { FormsModule } from '@angular/forms';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';
import { Brasilapi } from '../../services/brasilapi';
import { Estado, Municipio } from '../../models/brasilapi.models';


@Component({
  selector: 'app-cadastro',
  imports: [CommonModule, NzCardModule, FormsModule, NzInputModule, NzFormModule, NzButtonModule, NgxMaskDirective, NzSelectModule],
  providers: [ provideNgxMask() ],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss',
})
export class Cadastro {

  // declara a variavel cliente como sendo a criacao de um objeto cliente
  cliente: Cliente = Cliente.novoCliente() // var : tipo = valor 

  isEdicao: boolean = false // var : tipo = valor 

  estados: Estado[] = [] // var : tipo[] = valorInicial
  
  municipio: Municipio[] = [] // var : tipo[] = valorInicial

  constructor (
    private clienteService : ClienteService, // injeta o service para utilizar suas funcionalidades 
    private notification : NzNotificationService, // injeta o servico de notificacao do ng zorro
    private route : ActivatedRoute,
    private brasilApiService: Brasilapi
  ) {}

  // executa automaticamente ao criar component
  ngOnInit() {
    // carrega os estados da API
    this.carregarUfs();

    // verifica se existe o id na rota cadastro
    const id = this.route.snapshot.paramMap.get('id')

    // se sim
    if (id) {
      const clienteExistente = this.clienteService.buscarId(id)

      if(clienteExistente) {
        this.cliente = {...clienteExistente} // copia os dados do cliente existente para o cliente da tela

        this.isEdicao = true // indica que é modo edicao
      }
    }
  }

    salvar() {
    // valida se o nome esta vazio e se é menor que 3 char
    if (!this.cliente.nome || this.cliente.nome.length < 3) {
      this.notification.error('Erro', 'Nome deve ter no mínimo 3 caracteres');
      return;
    }
    
    // valida se o email esta vazio e se possui o @
    if (!this.cliente.email || !this.cliente.email.includes('@')) {
      this.notification.error('Erro', 'Email inválido');
      return; 
    }
    
    // valida se o cpf esta vazio e se possui 11 digitos
    if (!this.cliente.cpf || this.cliente.cpf.length !== 11) {
      this.notification.error('Erro', 'CPF deve ter 11 dígitos');
      return;
    }
    
    
    if (!this.cliente.dataNascimento) {
      this.notification.error('Erro', 'Data de nascimento deve ser informada!');
      return; 
    }
    
    // se passou de todas as validacoes, salva esse novo cliente
    this.clienteService.salvar(this.cliente);
    

    // mensagem baseado na edicao/registro
    const mensagem = this.isEdicao ? 'Cliente atualizado com sucesso!' : 'Cliente salvo com sucesso!';
    
    // exibe notificacao de sucesso 
    this.notification.success('Sucesso', mensagem);
  }

  // metodo limpar o forms
  limpar() {
    // cria cliente vazio, limpando dados do form
    this.cliente = Cliente.novoCliente();
  }

  carregarUfs() {
    // assim que a requisicao obter resultado ele chama o subscribe 
    this.brasilApiService.listarUfs().subscribe({
      // caso de sucesso , ele vai realizar 
      next: listaEstados => this.estados = listaEstados,
      // caso de erro, ele vai retornar
      error: erro => console.log('Erro ao buscar estados', erro)
    })
  }

  carregarMunicipios(uf: string) {
    if (uf) {
      this.brasilApiService.listarMunicipios(uf).subscribe({
        next: listaMunicipios => this.municipio = listaMunicipios,
        error: erro => console.log('Erro ao buscar municípios', erro)
      });
    }
  }

}
