1125

Tue Oct 12 2021 10:55:28 GMT+0100 (GMT+01:00)

 get sum sqlite android

Cursor cursor = db.rawQuery(
  "SELECT SUM(" + DbHelper.CART_TOTAL + ") as Total FROM " + DbHelper.CART_TABLE,
  null
);
if (cur.moveToFirst()) { int total = cursor.getInt(cursor.getColumnIndex("Total"));
/ / get final total

