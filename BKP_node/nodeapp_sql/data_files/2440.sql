2440

Tue Oct 12 2021 10:57:43 GMT+0100 (GMT+01:00)

 mysql spring boot application.properties

spring.datasource.url = jdbc: mysql: / / localhost: yourDatabase ? serverTimezone = UTC / /
set
  username
  and password as environment variables under application configuration so that the real ones won 't be pushed to github, only their aliases: USERNAME and PASSWORD in this case.  spring.datasource.username=${USERNAME} // instead of ${USERNAME} you may use a generic one as well, like ' root ' but then it will be pushed to github with the app so anyone can see you username and password. spring.datasource.password=${PASSWORD} spring.jpa.hibernate.ddl-auto=create-drop //running after the first time (when the tables are created in the database) or later when you want the data remain for later tests you have to change the key word ' create - drop ' to '
update
  ' so that the data remains in place. Oops! the database itself without the tables needs to be created manually first. spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL5Dialect spring.logging.level.org.hibernate.SQL=debug spring.jpa.show-sql=true
spring.jpa.hibernate.ddl-auto=update spring.datasource.url=jdbc:mysql://${MYSQL_HOST:localhost}:3306/db_example spring.datasource.username=springuser spring.datasource.password=ThePasswordCopy
spring.datasource.url=jdbc:mysql://localhost:3306/myDb spring.datasource.username=user1 spring.datasource.password=pass spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

