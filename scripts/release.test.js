

const { getArguments } = require('./release'); 
const mockExit = jest.spyOn(process, 'exit').mockImplementation(() => {});
const mockError = jest.spyOn(console, 'error').mockImplementation(() => {});


const runWithArgs = (args) => {
 
  const originalArgv = process.argv;
  process.argv = ['node', 'release.js', ...args];
  
  
  const result = getArguments();
  
  
  process.argv = originalArgv;
  
  return result;
};

describe('getArguments', () => {
    afterEach(() => {
        
        mockExit.mockClear();
        mockError.mockClear();
    });

    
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

    
    test('CT3: Deve encerrar o processo se tag="latest" e versao ausente', () => {
        runWithArgs(['--tag=latest']);
        
        
        expect(mockError).toHaveBeenCalledWith(
            "Pass the version to make the latest stable release!"
        );
        expect(mockExit).toHaveBeenCalledWith(1); // Encerra com código de erro 1
    });
    
   
    test('CT5: Deve encerrar o processo se o tag for inválido', () => {
        runWithArgs(['--tag=invalid_tag']);

        expect(mockError).toHaveBeenCalledWith(
            'Unsupported tag "invalid_tag", use "latest", "next" or "test".'
        );
        expect(mockExit).toHaveBeenCalledWith(1); 
    });
});