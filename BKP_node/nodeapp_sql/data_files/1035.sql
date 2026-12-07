1035

Tue Oct 12 2021 10:55:19 GMT+0100 (GMT+01:00)

 flutter sqlite auto incrementing id primary key

db.execSQL(
  "create table " + TABLE__WORK + " (ID INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,Name TEXT, Title TEXT, Time TEXT, Date TEXT)"
);

