// ========================================
// TESTES PARA EXERCÍCIOS BOOLEAN
// ========================================

const { validateForm, checkValue, testBooleanConversion } = require('../src/variables-exercises');

describe('Exercícios Boolean - Testes', () => {
  
  // TESTES PARA validateForm
  describe('validateForm', () => {
    
    test('deve retornar true para email e senha válidos', () => {
      // Arrange
      const email = 'user@email.com';
      const password = '123456';
      
      // Act
      const result = validateForm(email, password);
      
      // Assert
      expect(result).toBe(true);
    });

    test('deve retornar false para email inválido (sem @)', () => {
      // Arrange
      const email = 'useremail.com'; // sem @
      const password = '123456';
      
      // Act
      const result = validateForm(email, password);
      
      // Assert
      expect(result).toBe(false);
    });

    test('deve retornar false para senha muito curta', () => {
      // Arrange
      const email = 'user@email.com';
      const password = '123'; // menos de 6 caracteres
      
      // Act
      const result = validateForm(email, password);
      
      // Assert
      expect(result).toBe(false);
    });

    test('deve retornar false para email vazio', () => {
      // Arrange
      const email = '';
      const password = '123456';
      
      // Act
      const result = validateForm(email, password);
      
      // Assert
      expect(result).toBe(false);
    });

    test('deve retornar false para senha vazia', () => {
      // Arrange
      const email = 'user@email.com';
      const password = '';
      
      // Act
      const result = validateForm(email, password);
      
      // Assert
      expect(result).toBe(false);
    });

    test('deve retornar false para email null', () => {
      // Arrange
      const email = null;
      const password = '123456';
      
      // Act
      const result = validateForm(email, password);
      
      // Assert
      expect(result).toBe(false);
    });

    test('deve retornar false para senha undefined', () => {
      // Arrange
      const email = 'user@email.com';
      const password = undefined;
      
      // Act
      const result = validateForm(email, password);
      
      // Assert
      expect(result).toBe(false);
    });

    test('deve aceitar senha exatamente com 6 caracteres', () => {
      // Arrange
      const email = 'user@email.com';
      const password = 'abcdef'; // exatamente 6 caracteres
      
      // Act
      const result = validateForm(email, password);
      
      // Assert
      expect(result).toBe(true);
    });

    test('deve aceitar senha com mais de 6 caracteres', () => {
      // Arrange
      const email = 'user@email.com';
      const password = 'senhamuito123456'; // mais de 6 caracteres
      
      // Act
      const result = validateForm(email, password);
      
      // Assert
      expect(result).toBe(true);
    });

    test('deve aceitar email com múltiplos @', () => {
      // Arrange
      const email = 'user@domain@email.com';
      const password = '123456';
      
      // Act
      const result = validateForm(email, password);
      
      // Assert
      expect(result).toBe(true); // includes('@') retorna true se tem pelo menos um @
    });
  });

  // TESTES PARA checkValue
  describe('checkValue', () => {
    
    test('deve identificar valores truthy corretamente', () => {
      // Valores truthy
      expect(checkValue(true)).toBe('true é truthy');
      expect(checkValue(1)).toBe('1 é truthy');
      expect(checkValue(-1)).toBe('-1 é truthy');
      expect(checkValue('hello')).toBe('hello é truthy');
      expect(checkValue('false')).toBe('false é truthy'); // string não vazia
      expect(checkValue([])).toBe(' é truthy'); // array vazio (toString() vira '')
      expect(checkValue({})).toBe('[object Object] é truthy'); // objeto
      expect(checkValue(' ')).toBe('  é truthy'); // espaço é truthy
    });

    test('deve identificar valores falsy corretamente', () => {
      // Valores falsy
      expect(checkValue(false)).toBe('false é falsy');
      expect(checkValue(0)).toBe('0 é falsy');
      expect(checkValue(-0)).toBe('0 é falsy'); // -0 é representado como 0
      expect(checkValue('')).toBe(' é falsy'); // string vazia
      expect(checkValue(null)).toBe('null é falsy');
      expect(checkValue(undefined)).toBe('undefined é falsy');
      expect(checkValue(NaN)).toBe('NaN é falsy');
    });
  });

  // TESTES PARA testBooleanConversion
  describe('testBooleanConversion', () => {
    
    test('deve converter corretamente valores falsy', () => {
      // Testando string vazia
      const result = testBooleanConversion('');
      expect(result).toEqual({
        original: '',
        type: 'string',
        boolean: false,
        doubleNegation: false
      });
    });

    test('deve converter corretamente valores truthy', () => {
      // Testando string não vazia
      const result = testBooleanConversion('texto');
      expect(result).toEqual({
        original: 'texto',
        type: 'string',
        boolean: true,
        doubleNegation: true
      });
    });

    test('deve converter número zero corretamente', () => {
      const result = testBooleanConversion(0);
      expect(result).toEqual({
        original: 0,
        type: 'number',
        boolean: false,
        doubleNegation: false
      });
    });

    test('deve converter número positivo corretamente', () => {
      const result = testBooleanConversion(42);
      expect(result).toEqual({
        original: 42,
        type: 'number',
        boolean: true,
        doubleNegation: true
      });
    });

    test('deve converter null corretamente', () => {
      const result = testBooleanConversion(null);
      expect(result).toEqual({
        original: null,
        type: 'object', // typeof null === 'object' (quirk do JavaScript)
        boolean: false,
        doubleNegation: false
      });
    });

    test('deve converter undefined corretamente', () => {
      const result = testBooleanConversion(undefined);
      expect(result).toEqual({
        original: undefined,
        type: 'undefined',
        boolean: false,
        doubleNegation: false
      });
    });

    test('deve converter array vazio corretamente', () => {
      const result = testBooleanConversion([]);
      expect(result).toEqual({
        original: [],
        type: 'object',
        boolean: true, // array vazio é truthy
        doubleNegation: true
      });
    });

    test('deve converter objeto vazio corretamente', () => {
      const result = testBooleanConversion({});
      expect(result).toEqual({
        original: {},
        type: 'object',
        boolean: true, // objeto vazio é truthy
        doubleNegation: true
      });
    });
  });

  // TESTES DE OPERADORES LÓGICOS
  describe('Operadores Lógicos', () => {
    
    test('operador && (AND)', () => {
      expect(true && true).toBe(true);
      expect(true && false).toBe(false);
      expect(false && true).toBe(false);
      expect(false && false).toBe(false);
    });

    test('operador || (OR)', () => {
      expect(true || true).toBe(true);
      expect(true || false).toBe(true);
      expect(false || true).toBe(true);
      expect(false || false).toBe(false);
    });

    test('operador ! (NOT)', () => {
      expect(!true).toBe(false);
      expect(!false).toBe(true);
      expect(!'').toBe(true); // string vazia é falsy
      expect(!'texto').toBe(false); // string não vazia é truthy
      expect(!0).toBe(true); // zero é falsy
      expect(!1).toBe(false); // um é truthy
    });

    test('dupla negação (!!) para conversão boolean', () => {
      expect(!!true).toBe(true);
      expect(!!false).toBe(false);
      expect(!!'texto').toBe(true);
      expect(!!'').toBe(false);
      expect(!!1).toBe(true);
      expect(!!0).toBe(false);
      expect(!!null).toBe(false);
      expect(!!undefined).toBe(false);
      expect(!![]).toBe(true); // array vazio é truthy
      expect(!!{}).toBe(true); // objeto vazio é truthy
    });
  });

  // TESTES DE COMPARAÇÃO ESTRITA VS COERÇÃO
  describe('Comparações === vs ==', () => {
    
    test('igualdade estrita (===)', () => {
      expect(5 === 5).toBe(true);
      expect(5 === '5').toBe(false); // tipos diferentes
      expect(true === 1).toBe(false); // tipos diferentes
      expect(false === 0).toBe(false); // tipos diferentes
      expect(null === undefined).toBe(false); // tipos diferentes
    });

    test('igualdade com coerção (==)', () => {
      expect(5 == '5').toBe(true); // string convertida para número
      expect(true == 1).toBe(true); // boolean convertido para número
      expect(false == 0).toBe(true); // boolean convertido para número
      expect(null == undefined).toBe(true); // caso especial
      expect('' == 0).toBe(true); // string vazia convertida para 0
    });

    test('casos estranhos do ==', () => {
      expect([] == false).toBe(true); // array vazio vira string vazia, que vira 0
      expect('' == false).toBe(true); // string vazia vira 0
      expect('0' == false).toBe(true); // '0' vira 0
      expect('false' == false).toBe(false); // 'false' não vira boolean false
    });
  });
});

// TESTES DE INTEGRAÇÃO
describe('Cenários de Uso Real', () => {
  
  test('validação de múltiplos emails', () => {
    const emails = [
      'valid@email.com',
      'invalid.email.com',
      'another@domain.org',
      ''
    ];
    
    const results = emails.map(email => validateForm(email, '123456'));
    
    expect(results).toEqual([true, false, true, false]);
  });

  test('short-circuit evaluation', () => {
    // Testa se && retorna o primeiro valor falsy
    expect(false && 'never executed').toBe(false);
    expect(0 && 'never executed').toBe(0);
    expect('' && 'never executed').toBe('');
    
    // Testa se || retorna o primeiro valor truthy
    expect(true || 'never executed').toBe(true);
    expect('first' || 'never executed').toBe('first');
    expect(1 || 'never executed').toBe(1);
  });

  test('nullish coalescing (??) vs OR (||)', () => {
    const nullValue = null;
    const undefinedValue = undefined;
    const emptyString = '';
    const zero = 0;
    const defaultValue = 'default';
    
    // || considera todos os valores falsy
    expect(nullValue || defaultValue).toBe('default');
    expect(undefinedValue || defaultValue).toBe('default');
    expect(emptyString || defaultValue).toBe('default');
    expect(zero || defaultValue).toBe('default');
    
    // ?? considera apenas null e undefined
    expect(nullValue ?? defaultValue).toBe('default');
    expect(undefinedValue ?? defaultValue).toBe('default');
    expect(emptyString ?? defaultValue).toBe(''); // mantém string vazia
    expect(zero ?? defaultValue).toBe(0); // mantém zero
  });
});