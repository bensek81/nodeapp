76

Tue Oct 12 2021 10:53:40 GMT+0100 (GMT+01:00)

 ERROR 1290 (HY000): The MySQL server is running with the --secure-file-priv option so it cannot execute this statement

# Check the default location of secure_file_priv SHOW VARIABLES LIKE "secure_file_priv";
# Save the file in that location
Select
...From...INTO OUTFILE...LOAD DATA LOCAL INFILE...

