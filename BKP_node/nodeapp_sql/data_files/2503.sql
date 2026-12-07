2503

Tue Oct 12 2021 10:57:49 GMT+0100 (GMT+01:00)

 mysql url

import java.sql.*;   class MySqlConn{       public static void main(String args[]){           try{               Class.forName("com.mysql.cj.jdbc.Driver");               Connection conn = DriverManager.getConnection("jdbc:mysql://             localhost:3306/databasename","username","password");               Statement stmt = conn.createStatement();               ResultSet rs = stmt.executeQuery("select * from emp");                 con.close();           }catch(Exception ex){             System.out.println(ex);         }       } }  
<!-- MySQL dataSource config --> <bean id="dataSource" class="org.springframework.jdbc.datasource.DriverManagerDataSource">     <property name="driverClassName" value="com.mysql.cj.jdbc.Driver" /><!-- mysql 8 -->     <property name="url" value="jdbc:mysql://localhost:3306/mydb?useSSL=false&serverTimezone=UTC&characterEncoding=utf-8" />     <property name="username" value="matt" />     <property name="password" value="12345" /> </bean>

