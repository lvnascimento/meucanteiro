// Interface genérica que define o contrato de um "listener" para chamadas a APIs REST.
// O tipo genérico T representa o formato dos dados retornados em caso de sucesso,
// permitindo reaproveitar essa mesma estrutura para diferentes endpoints/respostas.
export interface APIListener<T> {
    // Chamado quando a requisição é concluída com sucesso, recebendo os dados já no formato T.
    onReceiveResults(results: T): void;

    // Chamado quando ocorre algum erro durante a requisição (ex: falha de rede, erro do servidor, etc.).
    // O tipo `unknown` é usado por segurança, já que o formato do erro pode variar.
    onError(error: unknown): void
}