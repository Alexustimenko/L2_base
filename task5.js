function primeFactors(n){
  const factors = new Map();

  
  for (let i = 2; i <= Math.sqrt(n); i++) {
    while (n % i === 0) {
      factors.set(i, (factors.get(i) || 0) + 1);
      n /= i;
    }
  }

  
  if (n > 1) {
    factors.set(n, (factors.get(n) || 0) + 1);
  }

  
  return [...factors.entries()]
    .map(([prime, count]) => count === 1 ? `(${prime})` : `(${prime}**${count})`)
    .join('');
}
