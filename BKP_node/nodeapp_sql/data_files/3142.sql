3142

Tue Oct 12 2021 10:58:54 GMT+0100 (GMT+01:00)

 postgres composite primary key

CREATE TABLE course_grades (
  quarter_id INTEGER,
  course_id TEXT,
  student_id INTEGER,
  grade INTEGER,
  PRIMARY KEY(quarter_id, course_id, student_id)
);
PRIMARY KEY(pk_1, pk_2,..., pk_n)

