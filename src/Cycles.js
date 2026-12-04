export function rangeSum(start, end) {
    const min = Math.min(start, end);
    const max = Math.max(start, end);
    let sum = 0;

    for (let value = min + (min % 2); value <= max; value += 2) {
        sum += value;
    }

    return sum;
}

export function iterationCount(value) {
    let count = 0;
    let remainder = value;

    while (remainder > 0.1) {
        remainder /= 2;
        count += 1;
    }

    return count;
}

export function symbolsReplace(message) {
    const symbols = Array.from(message);
    if (symbols.length < 3) {
        return message;
    }

    let index = 2;
    do {
        symbols[index] = '_';
        index += 3;
    } while (index < symbols.length);

    return symbols.join('');
}
