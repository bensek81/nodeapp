3604

Tue Oct 12 2021 10:59:42 GMT+0100 (GMT+01:00)

 select query in mysql

$ sql = "SELECT id, firstname, lastname FROM MyGuests";
$ result = $ conn - > query($ sql);
if ($ result - > num_rows > 0) { / / output data of each row while($ row = $ result - > fetch_assoc()) { echo "id: ".$ row [ "id" ]." - Name: ".$ row [ "firstname" ]." ".$ row [ "lastname" ]."<br>";
} }
else { echo "0 results";
} $ conn - > close();
SELECT
  *
FROM
  ` table_name `;
SELECT
  ` col1 `,
  ` col2 `
FROM
  ` table_name `;
SELECT
  ` col1 as name `,
  ` col2 as email `
FROM
  ` table_name `;
SELECT
  *
FROM
  ` table_name `
WHERE
  id = '1';
SELECT
  column_name(s)
FROM
  table_name
SELECT
  ` nachname `,
  ` vorname `
FROM
  testadressen
WHERE
  vorname = 'Fischer'
SELECT
  select_list
FROM
  table_name;

