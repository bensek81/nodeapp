1247

Tue Oct 12 2021 10:55:41 GMT+0100 (GMT+01:00)

 how to check nls timestamp format in oracle

SELECT
  *
FROM
  (
    SELECT
      'SESSION' SCOPE,
      nsp.*
    FROM
      NLS_SESSION_PARAMETERS nsp
    UNION ALL
    SELECT
      'DATABASE' SCOPE,
      ndp.*
    FROM
      NLS_DATABASE_PARAMETERS ndp
    UNION ALL
    SELECT
      'INSTANCE' SCOPE,
      nip.*
    FROM
      NLS_INSTANCE_PARAMETERS nip
  ) a PIVOT (
    listagg(VALUE) WITHIN GROUP (
      ORDER BY
        SCOPE
    ) FOR SCOPE IN (
      'SESSION' AS "SESSION",
      'DATABASE' AS DATABASE,
      'INSTANCE' AS INSTANCE
    )
  );
-- &dArr; Test it &dArr; (Fiddle source link)

