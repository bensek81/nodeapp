32

Tue Oct 12 2021 10:53:36 GMT+0100 (GMT+01:00)

 BigQuery Remove Duplicate Keys From Table

# standardSQL CREATE
OR REPLACE TABLE ` myproject.datasetID.tableID ` AS
SELECT
  *
FROM
  (
    SELECT
      AS VALUE ANY_VALUE(new_table)
    FROM
      ` myproject.dev.sample ` AS new_table
    GROUP BY
      key1 #,
      key2
  )

