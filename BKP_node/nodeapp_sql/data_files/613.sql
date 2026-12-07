613

Tue Oct 12 2021 10:54:36 GMT+0100 (GMT+01:00)

 copy table from redshift to s3

UNLOAD ('select * from my_schema.my_table') to 's3://bucket-name/file_&rsquo;  iam_role ' arn: aws: iam:: 482569874589: role / RedshiftLoaderRole & rsquo;
;

