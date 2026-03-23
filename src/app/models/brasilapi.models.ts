export interface Estado {
     // deve ser a mesma informaçao que retorna no corpo da api
    sigla: string,
    nome: string

    // exemplo, nesse caso so iremos utilizar sigla e nome
    //  {
    // "id": 11,
    // "sigla": "RO",
    // "nome": "Rondônia",
    // "regiao": {
    //   "id": 1,
    //   "sigla": "N",
    //   "nome": "Norte"
    // }
}

export interface Municipio {
    // deve ser a mesma informaçao que retorna no corpo da api
    nome : string,
    codigo_ibge: string

    // exemplo
    // { "nome": "ADAMANTINA",
    // "codigo_ibge": "3500105" }
  
}