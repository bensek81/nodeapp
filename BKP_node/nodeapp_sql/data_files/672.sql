672

Tue Oct 12 2021 10:54:42 GMT+0100 (GMT+01:00)

 create mysql user

CREATE USER 'user' @ 'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON *.* TO 'user' @ 'localhost';
FLUSH PRIVILEGES;
CREATE USER 'newuser' @ 'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON *.* TO 'newuser' @ 'localhost';
FLUSH PRIVILEGES;
CREATE USER 'norris' @ 'localhost' IDENTIFIED BY 'password';
# First Login mysql shell..sudo mysql - u root - p CREATE USER 'username' @ 'localhost' IDENTIFIED BY 'P4ssW0rd';
GRANT ALL PRIVILEGES ON *.* TO 'username' @ 'localhost';
FLUSH PRIVILEGES;
# in the case
  below,
  your username is dbuser #
  and we assume that the mysql db is located in the same server
  or box
  from
  where
    you want to access it
  from
    # after the IDENTIFIED BY
    and within the single qoute (
      ') you you should replace ' complexPassword ' with a password your desire CREATE USER ' dbuser '@' localhost ' IDENTIFIED BY ' complexPassword ';  #we assume that the name of your database is db_name #the command below grants the user you created with privilege to only database db_name #if your want dbuser to have access to all database the replace db_name with * GRANT ALL PRIVILEGES ON db_name . * TO ' dbuser '@' localhost ';  #the command below reloads the privileges of mysql with your new user privileges FLUSH PRIVILEGES;
CREATE USER ' newuser '@' % ' IDENTIFIED BY ' user_password '; GRANT ALL PRIVILEGES ON *.* TO ' newuser '@' % '; SHOW GRANTS FOR ' newuser '@' % '; FLUSH PRIVILEGES;

