1647

Tue Oct 12 2021 10:56:23 GMT+0100 (GMT+01:00)

 insert postgres

INSERT INTO
  films (code, title, did, date_prod, kind)
VALUES
  ('T_601', 'Yojimbo', 106, '1961-06-16', 'Drama');
INSERT INTO
  films (code, title, did, date_prod, kind)
VALUES
  ('T_601', 'Yojimbo', 106, '1961-06-16', 'Drama');
INSERT INTO
  table_name(
    column1,
    column2,
    & hellip;
)
VALUES
  (
    value1,
    value2,
    & hellip;
) RETURNING *;
Code language: SQL (Structured Query Language) (sql) try: connection = psycopg2.connect(* * postgres_credentials()) cursor = connection.cursor() records = [ (1, 'FOO'),
(2, 'SPAM') ] placeholders = ','.join([ '%s' ] * len(records)) # = > '%s,%s' sql = f """             INSERT INTO schema.table(id, field)             VALUES {placeholders}         """ # Mogrify helpful to debug command sent to DB bc transforms command into human readable form.# It 's not necessary. Could just use executemany, but slower & harder to debug command as SO suggests.         insert_statement = cursor.mogrify(sql, records)         # print(insert_statement.decode(' utf -8 '))          cursor.execute(insert_statement)         # cursor.executemany(sql, records) # SLOW bc executes and commits each record one at a time.         # print(cursor.mogrify(sql, records).decode(' utf -8 '))          connection.commit()      except psycopg2.DatabaseError:         raise     finally:         if not connection.closed:             cursor.close()             connection.close()

