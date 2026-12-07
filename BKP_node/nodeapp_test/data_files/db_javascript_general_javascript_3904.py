==============================
 pyspark dataframe json string  
==============================
newJson = '{"Name":"something","Url":"https://stackoverflow.com","Author":"jangcy","BlogEntries":100,"Caller":"jangcy"}' df = spark.read.json(sc.parallelize([newJson])) df.show(truncate=False)
  
==============================
3904 at  Tue Oct 12 2021 13:32:46 GMT+0100 (GMT+01:00)
==============================
