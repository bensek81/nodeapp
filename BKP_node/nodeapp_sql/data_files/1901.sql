1901

Tue Oct 12 2021 10:56:48 GMT+0100 (GMT+01:00)

 mysql 8 geo to json

/ / second argument is max decimal degits mysql >
SELECT
  ST_AsGeoJSON(ST_GeomFromText('POINT(11.11111 12.22222)'), 2);
+ -------------------------------------------------------------+ | ST_AsGeoJSON(ST_GeomFromText('POINT(11.11111 12.22222)'),2) | +-------------------------------------------------------------+ | {"type": "Point", "coordinates": [11.11, 12.22]}            | +-------------------------------------------------------------+

