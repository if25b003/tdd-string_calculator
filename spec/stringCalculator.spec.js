const { add } = require('../src/stringCalculator');

test('empty string returns 0', () => {
  expect(add('')).toBe(0);
});

test('single number returns that number', () => {
  expect(add('1')).toBe(1);
});

test('two numbers comma separated returns their sum', () => {
  expect(add('1,2')).toBe(3);
});

test('two larger numbers comma separated returns their sum', () => {
  expect(add('1,27')).toBe(28);
});

test('three numbers comma separated returns their sum', () => {
  expect(add('15,17,21')).toBe(53);
});

test('four numbers comma separated returns their sum', () => {
  expect(add('1,5,27,45')).toBe(78);
});

test('five numbers comma separated returns their sum', () => {
  expect(add('1,10,100,1000,10000')).toBe(11111);
});
