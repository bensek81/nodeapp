3708

Tue Oct 12 2021 10:59:53 GMT+0100 (GMT+01:00)

 spark sql convert string to date

spark.sql(
  """   SELECT TO_DATE(CAST(UNIX_TIMESTAMP('12/31/2049', 'MM/dd/yyyy') AS TIMESTAMP)) AS newdate"""
).show()

