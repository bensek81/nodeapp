911

Tue Oct 12 2021 10:55:06 GMT+0100 (GMT+01:00)

 doublon sql

-- exemple -- recherche doublon sur la table demande pour les champs :  -- nom_demandeur, prenom_demandeur, actif  SELECT   COUNT(*) AS nbr_doublon, nom_demandeur, prenom_demandeur, actif FROM     demandes GROUP BY nom_demandeur,prenom_demandeur,actif HAVING   COUNT(*) > 1
SELECT
  _column,
  COUNT(*)
FROM
  _table
GROUP BY
  _column
HAVING
  COUNT(*) > 1

