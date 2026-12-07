4491

Tue Oct 12 2021 11:01:14 GMT+0100 (GMT+01:00)

 this is incompatible with sql mode=only full group by laravel

SET GLOBAL sql_mode=(SELECT REPLACE(@@sql_mode,'ONLY_FULL_GROUP_BY','')); SET SESSION sql_mode=(SELECT REPLACE(@@sql_mode,'ONLY_FULL_GROUP_BY',''));
mysql > SET GLOBAL sql_mode=(SELECT REPLACE(@@sql_mode,'ONLY_FULL_GROUP_BY',''));
'connections' => [ ...      'mysql' => [     ...         'strict' => false,         ...      ],  ]

