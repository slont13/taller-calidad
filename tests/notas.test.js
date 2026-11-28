const { calcularPromedio, estado } = require('../src/notas');

test('promedio de 3 notas', () => {
  expect(calcularPromedio([3, 4, 5])).toBe(4);
});

test('estado aprobado', () => {
  expect(estado(4)).toBe('Aprobado');
});

test('estado recupera', () => {
  expect(estado(2)).toBe('Recupera');
});

test('estado reprobado', () => {
  expect(estado(1)).toBe('Reprobado');
});