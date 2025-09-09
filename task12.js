function longest(arr, n) {
  return arr
    .map((str, index) => ({ str, len: str.length, index }))
    .sort((a, b) => {
      if (b.len !== a.len) return b.len - a.len; 
      return a.index - b.index; 
    })[n - 1].str; 
}
