65

Tue Oct 12 2021 12:26:06 GMT+0000 (temps universel coordonné)

 Convert longest string in array

const findLongest = words => Math.max(...(words.map(el => el.length))); // Example findLongest(['always','look','on','the','bright','side','of','life']);  // 6

