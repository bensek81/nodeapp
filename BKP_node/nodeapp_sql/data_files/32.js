32

Tue Oct 12 2021 09:53:36 GMT+0000 (temps universel coordonné)

 BigQuery Remove Duplicate Keys From Table

#standardSQL CREATE OR REPLACE TABLE `myproject.datasetID.tableID`
AS SELECT * FROM(SELECT AS VALUE ANY_VALUE(new_table) FROM `myproject.dev.sample`
    AS new_table GROUP BY key1 #, key2)

