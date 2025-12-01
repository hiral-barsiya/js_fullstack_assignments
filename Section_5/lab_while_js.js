// Sum of even numbers between 1 and 20
let sum = 0;
let i = 1;
while (i <= 20) {
  if (i % 2 === 0) sum += i;
  i++;
}
console.log('Sum of evens 1..20 =', sum);