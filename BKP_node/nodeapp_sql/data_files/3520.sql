3520

Tue Oct 12 2021 10:59:34 GMT+0100 (GMT+01:00)

 run sql script from command line

# Integrated Security sqlcmd - S Serverinstance - E - i import_file.sql # UserName
and Password sqlcmd - S < server Name > - U sa - P sapassword - i inputquery_file_name - o outputfile_name sqlplus username / password @ service -- OR sqlplus / as sysdba  SQL> SELECT sysdate FROM dual;  SQL> @C:\Users\folder\script.sql -- OR  SQL> START C:\Users\folder\script.sql
mysql - u yourUserName - p yourDatabaseName < yourFileName.sql sqlplus username / password @ service -- OR sqlplus / as sysdba  SQL> SELECT * FROM dual;

