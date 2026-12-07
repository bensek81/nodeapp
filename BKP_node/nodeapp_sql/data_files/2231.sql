2231

Tue Oct 12 2021 10:57:22 GMT+0100 (GMT+01:00)

 mysql jdbc query

Connection conn = DriverManager.getConnection(url, username, password);
Statement stmt = conn.createStatement();
String sql = "SELECT first_name, last_name, email " + "FROM candidates";
ResultSet rs = stmt.executeQuery(sql)

