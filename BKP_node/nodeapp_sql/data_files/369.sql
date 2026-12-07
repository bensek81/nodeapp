369

Tue Oct 12 2021 10:54:11 GMT+0100 (GMT+01:00)

 android sqlite add column if not exists

Cursor cursor = database.rawQuery("SELECT * FROM MY_TABLE", null);
/ / grab cursor for all data int deleteStateColumnIndex = cursor.getColumnIndex("MISSING_COLUMN");
/ / see if the column is there if (deleteStateColumnIndex < 0) { / / missing_column not there -
add
  it database.execSQL(
    "ALTER TABLE MY_TABLE ADD COLUMN MISSING_COLUMN int null;"
  );
}

