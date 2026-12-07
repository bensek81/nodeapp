4737

Tue Oct 12 2021 11:01:38 GMT+0100 (GMT+01:00)

 xamarin sqlite get each row of table

public List < AlbumTable > getalldata() { try { using (
  var connection = new SQLiteConnection(Path.Combine(dir.AbsolutePath, "album.db"))
) { return connection.Table < AlbumTable > ().ToList();
} } catch (SQLiteException ex) { return null;
} }

