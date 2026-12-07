1699

Tue Oct 12 2021 10:56:28 GMT+0100 (GMT+01:00)

 java.sql.SQLException: Unknown initial character set index '255' received from server. Initial client character set can be forced via the 'characterEncoding' property.

Please
add
  ? characterEncoding = latin1 like this way "jdbc:mysql://localhost/yourDB?characterEncoding=latin1";
add
  after database name: database_name ? characterEncoding = utf8

