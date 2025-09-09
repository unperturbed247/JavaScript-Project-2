// Factorial
function factorial(n) {
  if (n < 0) throw new Error('Factorial not defined for negative numbers');
  return n <= 1 ? 1 : n * factorial(n - 1);
}

// Prime Number Check
function isPrime(n) {
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;
  for (let i = 5; i * i <= n; i += 6) {
    if (n % i === 0 || n % (i + 2) === 0) return false;
  }
  return true;
}

// Fibonacci Sequence (generate first 'terms' numbers)
function fibonacciSequence(terms) {
  if (terms <= 0) return [];
  if (terms === 1) return [0];
  const seq = [0, 1];
  while (seq.length < terms) {
    const n = seq.length;
    seq.push(seq[n - 1] + seq[n - 2]);
  }
  return seq;
}
