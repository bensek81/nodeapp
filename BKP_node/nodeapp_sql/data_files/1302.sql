1302

Tue Oct 12 2021 10:55:46 GMT+0100 (GMT+01:00)

 how to define a save method in ruby for sqlite3 databases

def save sql = < < - SQL
INSERT INTO
  songs (name, album)
VALUES
  (?, ?) SQL DB [: conn ].execute(sql, self.name, self.album) @ id = DB [: conn ].execute("SELECT last_insert_rowid() FROM songs") [ 0 ] [ 0 ]
end

