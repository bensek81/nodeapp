619

Tue Oct 12 2021 10:54:37 GMT+0100 (GMT+01:00)

 copying query result to excel

COPY (
  SELECT
    *
  FROM
    tracks
  WHERE
    genre_id = 6
) TO '/Users/dave/Downloads/blues_tracks.csv' DELIMITER ',' CSV HEADER;

