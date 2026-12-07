==============================
 cnpj validator javascript  
==============================
let valida = (cnpj) => {         cnpj = cnpj.replace(/[^\d]+/g, '');         // verificando se tem a quantidade certa de caracter e se n&atilde;o tem todos caracteres iguais         if(cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj))             return false;         let t = cnpj.length - 2,             d = cnpj.substring(t),             d1 = parseInt(d.charAt(0)),             d2 = parseInt(d.charAt(1)),             calc = x => {                 let n = cnpj.substring(0, x),                     y = x - 7,                     s = 0,                     r = 0;                 for (let i = x; i >= 1; i--) {                     s += n.charAt(x - i) * y--;                     if (y < 2)                         y = 9;                 }                 r = 11 - s % 11;                 return r > 9 ? 0 : r;             }         return calc(t) === d1 && calc(t + 1) === d2; }
  
==============================
750 at  Tue Oct 12 2021 13:27:19 GMT+0100 (GMT+01:00)
==============================
