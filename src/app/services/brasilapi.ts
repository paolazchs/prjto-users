import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs'; // rxjs transforma o angular em algo reativo
import { Estado, Municipio } from '../models/brasilapi.models';

@Injectable({
  providedIn: 'root',
})
export class Brasilapi {

  baseUrl: string = 'https://brasilapi.com.br/api';
  
  constructor( private http: HttpClient) {}

  // observable significa que o metodo observa esperando os dados chegarem , uma requisicao assincrona 
  listarUfs() : Observable<Estado[]> { // significa que vai esperar um array de estados 
    return this.http.get<Estado[]>(this.baseUrl + '/ibge/uf/v1') 
    // faz uma requisicao get(this.http.get) que retorna obrigatoriamente um <array de estados> dentro do path https://brasilapi.com.br/api/ibge/uf/v1
  }

  listarMunicipios(uf: string) : Observable<Municipio[]> {
    return this.http.get<Municipio[]> (this.baseUrl + '/ibge/municipios/v1/' + uf)
  }
}
