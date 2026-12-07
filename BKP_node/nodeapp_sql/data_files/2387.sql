2387

Tue Oct 12 2021 10:57:38 GMT+0100 (GMT+01:00)

 mysql select update same table

UPDATE
  products_description pd
  INNER JOIN products_description pd2 ON (
    pd.products_id = pd2.products_id
    AND pd2.language_id = 1
    AND pd.language_id <> 1
  )
SET
  pd.products_seo = pd2.products_seo;

