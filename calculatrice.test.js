const { additionner, soustraire, multiplier, diviser } = require('./calculatrice');

describe('Tests Calculatrice', () => {
  test('additionner : 2 + 3 = 5', () => {
    expect(additionner(2, 3)).toBe(5);
  });
  test('soustraire : 10 - 4 = 6', () => {
    expect(soustraire(10, 4)).toBe(6);
  });
  test('multiplier : 3 * 4 = 12', () => {
    expect(multiplier(3, 4)).toBe(12);
  });
  test('diviser : 10 / 2 = 5', () => {
    expect(diviser(10, 2)).toBe(5);
  });
  test('diviser par zéro lève une erreur', () => {
    expect(() => diviser(5, 0)).toThrow("Division par zéro impossible");
  });
});
