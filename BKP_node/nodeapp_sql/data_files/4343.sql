4343

Tue Oct 12 2021 11:00:57 GMT+0100 (GMT+01:00)

 sql view postgresql

CREATE VIEW customer_master AS
SELECT
  cu.customer_id AS id,
  cu.first_name | | ' ' | | cu.last_name AS name,
  a.address,
  a.postal_code AS "zip code",
  a.phone,
  city.city,
  country.country,
  CASE
    WHEN cu.activebool THEN 'active'
    ELSE ''
  END AS notes,
  cu.store_id AS sid
FROM
  customer cu
  INNER JOIN address a USING (address_id)
  INNER JOIN city USING (city_id)
  INNER JOIN country USING (country_id);
CREATE
OR REPLACE view_name AS query CREATE VIEW customer_master AS
SELECT
  cu.customer_id AS id,
  cu.first_name | | ' ' | | cu.last_name AS name,
  a.address,
  a.postal_code AS "zip code",
  a.phone,
  city.city,
  country.country,
  CASE
    WHEN cu.activebool THEN 'active'
    ELSE ''
  END AS notes,
  cu.store_id AS sid,
  cu.email
FROM
  customer cu
  INNER JOIN address a USING (address_id)
  INNER JOIN city USING (city_id)
  INNER JOIN country USING (country_id);
SELECT
  *
FROM
  customer_master;
SELECT
  *
FROM
  viewname;
CREATE [
OR REPLACE ] [ TEMP | TEMPORARY ] VIEW name [ (column_name [,...]) ] [ WITH (view_option_name [ = view_option_value ] [,...]) ] AS query

