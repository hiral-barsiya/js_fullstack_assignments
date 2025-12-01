// do-while asking user until number > 10
// In browsers use prompt; here we simulate with a loop
let input = 0;
do {
  // replace prompt(...) with fixed value when testing
  input = parseInt(prompt('Enter a number greater than 10:'), 10);
} while (isNaN(input) || input <= 10);
console.log('You entered', input);