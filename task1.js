function hasTwoCubeSums(n) {
    const cubePairs = new Map();

    
    for (let a = 1; a * a * a < n; a++) {
        for (let b = a + 1; b * b * b < n; b++) {
            const sum = a ** 3 + b ** 3;
            if (sum === n) {
                const key = `${a},${b}`;
                cubePairs.set(key, true);
            }
        }
    }

    
    let count = 0;
    for (let a = 1; a * a * a < n; a++) {
        for (let b = a + 1; b * b * b < n; b++) {
            if (a !== b) {
                const sum = a ** 3 + b ** 3;
                if (sum === n) {
                    count++;
                    if (count >= 2) return true;
                }
            }
        }
    }

    return false;
}
