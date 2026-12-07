1376

Tue Oct 12 2021 10:55:53 GMT+0100 (GMT+01:00)

 how to get list of synonyms in oracle

-- Depending on connected user grants: SELECT * FROM USER_SYNONYMS WHERE SYNONYM_NAME = 'syn_name';  -- User synonyms SELECT * FROM ALL_SYNONYMS WHERE TABLE_NAME = 'table_name';	  -- Available to user SELECT * FROM DBA_SYNONYMS WHERE TABLE_OWNER = 'schema_name'; -- All schemas

