3870

Tue Oct 12 2021 11:00:10 GMT+0100 (GMT+01:00)

 sql developer connect to sql server

1.Download the jTDS 3rd party JDBC driver,
version 1.2.8
from
  here https: / / sourceforge.net / projects / jtds / files / jtds / 1.2.8 / jtds -1.2.8 - dist.zip / download 2.Save
  and extract the contents of the jtds -1.2.8 - dist.zip file somewhere safe (
    ex: & ldquo;
C: \ oracle \ sqldeveloper \
add
  - ons \ jtds -1.2.8 - dist \ & rdquo;
).3.Start SQL Developer go to Tools > Preferences > Database > Third Party JDBC Drivers.4.Click & ldquo;
Add
  Entry & rdquo;
,
point to the & lsquo;
jtds -1.2.8.jar & rsquo;
file location,
then
select
  it
  and click OK.5.Create a new connection,
  and choose the & ldquo;
SQLServer & rdquo;
tab.6.Enter the following details: Connection Name (required for database retrieval),
Username,
Password,
Hostname,
and Port.7.Click & ldquo;
Retrieve database & rdquo;
and
select
  the appropriate database,
  then Save / Test / Connect as you would do normally.

