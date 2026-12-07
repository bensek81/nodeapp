218

Tue Oct 12 2021 10:53:55 GMT+0100 (GMT+01:00)

 SQL Update-Klausel

Mit UPATE werden Datenwerte in der Datenbank aktualisiert.Nach Bed & uuml;
rfnis k & ouml;
nnen auch mehrere Datens & auml;
tze auf einmal ver & auml;
ndert werden.Mit
WHERE
  werden nur bestimmte Datens & auml;
tze zu aktualisiert.UPDATE suppliers
SET
  supplier_id = 50,
  supplier_name = 'Apple',
  city = 'Cupertino'
WHERE
  supplier_name = 'Google';

