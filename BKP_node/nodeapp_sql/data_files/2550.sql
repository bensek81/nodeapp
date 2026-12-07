2550

Tue Oct 12 2021 10:57:53 GMT+0100 (GMT+01:00)

 mysqli connect using prepare statement

$ stmt = $ mysqli - > prepare("DELETE FROM myTable WHERE id = ?");
$ stmt - > bind_param("i", $ _SESSION [ 'id' ]);
$ stmt - > execute();
$ stmt - > close();
Copy $ stmt = $ mysqli - > prepare("INSERT INTO myTable (name, age) VALUES (?, ?)");
$ stmt - > bind_param("si", $ _POST [ 'name' ], $ _POST [ 'age' ]);
$ stmt - > execute();
$ stmt - > close();
Copy $ stmt = $ mysqli - > prepare("UPDATE myTable SET name = ? WHERE id = ?");
$ stmt - > bind_param("si", $ _POST [ 'name' ], $ _SESSION [ 'id' ]);
$ stmt - > execute();
$ stmt - > close();
Copy

