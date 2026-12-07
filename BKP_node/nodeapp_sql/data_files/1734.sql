1734

Tue Oct 12 2021 10:56:31 GMT+0100 (GMT+01:00)

 laravel paginate raw sql

$ items = DB:: table('team') - > selectRaw(
  'SELECT *,earth_distance(ll_to_earth(team.lat, team.lng), ll_to_earth(23.1215939329,113.3096030895)) AS distance'
) - > whereRaw(
  'earth_box(ll_to_earth(23.1215939329,113.3096030895),1000) @> ll_to_earth(team.lat, team.lng)'
) - > paginate(10);
foreach($ items as $ item) { echo $ item - > distance;
}

