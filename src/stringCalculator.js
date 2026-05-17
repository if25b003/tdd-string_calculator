function add(numbers) {
  if (numbers === '') return 0;
  var parts = numbers.split(',');
  if (parts.length === 1) return parseInt(parts[0]);
  return parseInt(parts[0]) + parseInt(parts[1]);
}

module.exports = { add };
