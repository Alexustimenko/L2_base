function createPhoneNumber(numbers) {
  if (numbers.length !== 10 || !numbers.every(n => n >= 0 && n <= 9)) {
    throw new Error("Input must be an array of 10 integers between 0 and 9.");
  }

  const areaCode = numbers.slice(0, 3).join('');
  const centralOfficeCode = numbers.slice(3, 6).join('');
  const lineNumber = numbers.slice(6).join('');

  return `(${areaCode}) ${centralOfficeCode}-${lineNumber}`;
}
