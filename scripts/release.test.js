// Arquivo: scripts/release.test.js

const { getArguments } = require('./release'); // Supondo que você exportou a função
const mockExit = jest.spyOn(process, 'exit').mockImplementation(() => {});
const mockError = jest.spyOn(console, 'error').mockImplementation(() => {});

// Função auxiliar para simular os argumentos de linha de comando
const runWithArgs = (args) => {
  // Simula o process.argv
  const originalArgv = process.argv;
  process.argv = ['node', 'release.js', ...args];
  
  // Roda a função e captura a saída
  const result = getArguments();
  
  // Restaura os argumentos originais
  process.argv = originalArgv;
  
  return result;
};

describe('getArguments', () => {
    afterEach(() => {
        // Limpa o mock a cada teste
        mockExit.mockClear();
        mockError.mockClear();
    });

    // CT2: Tag 'latest' (Válido) - Sucesso
    test('CT2: Deve retornar tag "latest" e versao especifica', () => {
        const [tag, version, nonInteractive] = runWithArgs([
            '--tag=latest',
            '--version=1.2.3'
        ]);
        expect(tag).toBe('latest');
        expect(version).toBe('1.2.3');
        expect(nonInteractive).toBe(false);
        expect(mockExit).not.toHaveBeenCalled(); // Não deve encerrar
    });

    // CT3: Tag 'latest' (Inválido) - Erro
    test('CT3: Deve encerrar o processo se tag="latest" e versao ausente', () => {
        runWithArgs(['--tag=latest']);
        
        // Verifica se o processo foi encerrado e a mensagem de erro correta
        expect(mockError).toHaveBeenCalledWith(
            "Pass the version to make the latest stable release!"
        );
        expect(mockExit).toHaveBeenCalledWith(1); // Encerra com código de erro 1
    });
    
    // CT5: Tag Inválido - Erro
    test('CT5: Deve encerrar o processo se o tag for inválido', () => {
        runWithArgs(['--tag=invalid_tag']);

        expect(mockError).toHaveBeenCalledWith(
            'Unsupported tag "invalid_tag", use "latest", "next" or "test".'
        );
        expect(mockExit).toHaveBeenCalledWith(1); 
    });
});