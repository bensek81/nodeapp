2318

Tue Oct 12 2021 10:57:31 GMT+0100 (GMT+01:00)

 mysql récupérer le code création de vue

SELECT
  VIEW_DEFINITION
FROM
  information_schema.VIEWS
WHERE
  TABLE_NAME = 'nom_de_la_vue'

