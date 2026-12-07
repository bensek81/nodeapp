4490

Tue Oct 12 2021 11:01:13 GMT+0100 (GMT+01:00)

 this is incompatible with sql mode=only full group by

SET GLOBAL sql_mode=(SELECT REPLACE(@@sql_mode,'ONLY_FULL_GROUP_BY','')); SET SESSION sql_mode=(SELECT REPLACE(@@sql_mode,'ONLY_FULL_GROUP_BY',''));
mysql > SET GLOBAL sql_mode=(SELECT REPLACE(@@sql_mode,'ONLY_FULL_GROUP_BY',''));
'connections' => [ ...      'mysql' => [     ...         'strict' => false,         ...      ],  ]
mysql > SET GLOBAL sql_mode=(SELECT REPLACE(@@sql_mode,'ONLY_FULL_GROUP_BY','')); 
check this article for solved this issue  https://afrijaldzuhri.com/mengatasi-error-group-by-di-mysql/

