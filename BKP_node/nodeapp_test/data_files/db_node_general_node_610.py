==============================
 frameworks  nodejs  node log centered  
==============================
// Center text horizontally
function logXCentered(s) {
  console.log(' '.repeat(process.stdout.columns / 2 - s.length / 2) + s);
}
logXCentered('This text is centered horizontally.');

// Center text both, horizontally and vertically
function logCentered(s) {
  console.log(
    '\n'.repeat(process.stdout.rows / 2) +
      ' '.repeat(process.stdout.columns / 2 - s.length / 2) +
      s +
      '\n'.repeat(process.stdout.rows / 2 - 1)
  );
}
logCentered('This text is centered.');  
==============================
610 at  Thu Oct 14 2021 20:41:32 GMT+0100 (GMT+01:00)
==============================
