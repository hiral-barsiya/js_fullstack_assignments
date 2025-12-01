function safeDivide(a, b) {
  try {
    if (b === 0) throw new Error('Cannot divide by zero');
    return a / b;
  } catch (err) {
    console.error('Error:', err.message);
    return null;
  } finally {
    // optional cleanup
  }
}
console.log(safeDivide(10,0));