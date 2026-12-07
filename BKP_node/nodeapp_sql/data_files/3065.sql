3065

Tue Oct 12 2021 10:58:47 GMT+0100 (GMT+01:00)

 pdo mysql insert

< ? php $ pdo = new PDO(
  'mysql:host=localhost;dbname=test',
  'username',
  'password'
);
$ statement = $ pdo - > prepare(
  "INSERT INTO users (email, vorname, nachname) VALUES (?, ?, ?)"
);
$ statement - > execute(array('info@php-einfach.de', 'Klaus', 'Neumann'));
? >

