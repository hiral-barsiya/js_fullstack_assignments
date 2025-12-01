// Check positive, negative or zero
function checkNumber(n) {
  if (n > 0) return 'positive';
  else if (n < 0) return 'negative';
  else return 'zero';
}
console.log(checkNumber(5)); // positive
console.log(checkNumber(0)); // zero