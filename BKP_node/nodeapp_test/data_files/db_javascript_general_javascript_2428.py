==============================
 javascript letters as number  
==============================
const toChars = n => `${n >= 26 ? toChars(Math.floor(n / 26) - 1) : ''}${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[n % 26]}`;  // Examples toChars(0);     // A toChars(1);     // B toChars(25);    // Z
  
==============================
2428 at  Tue Oct 12 2021 13:30:15 GMT+0100 (GMT+01:00)
==============================
