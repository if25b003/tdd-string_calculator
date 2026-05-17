function add(numbers) {
  if (numbers === '') return 0;
  var parts = numbers.split(',');
  var total = 0;
  for (var i = 0; i < parts.length; i++) {
    total += parseInt(parts[i]);
  }
  return total;
}

module.exports = { add };
