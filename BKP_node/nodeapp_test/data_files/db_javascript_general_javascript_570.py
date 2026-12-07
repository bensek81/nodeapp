==============================
 bq show pretty json  
==============================
bq show --format=prettyjson bigquery-public-data:samples.wikipedia | jq '.schema.fields' 
  
==============================
570 at  Tue Oct 12 2021 13:27:00 GMT+0100 (GMT+01:00)
==============================
