function findMissing(list) {

  list.sort((a, b) => a - b);

  
  const n = list.length + 1; 
  const totalDiff = list[list.length - 1] - list[0];
  const expectedDiff = totalDiff / (n - 1);

  
  for (let i = 0; i < list.length - 1; i++) {
    if (list[i + 1] - list[i] !== expectedDiff) {
      return list[i] + expectedDiff;
    }
  }

  
  return null;
}
