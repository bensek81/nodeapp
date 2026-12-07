3047

Tue Oct 12 2021 10:58:45 GMT+0100 (GMT+01:00)

 order by in codeigniter query builder

$ this - > db - > order_by('title', 'DESC');
/ / Produces:
ORDER BY
  ` title ` DESC $ this - > db - > order_by('RegisteredUserID', 'ASC') / / Produces:
ORDER BY
  ` RegisteredUserID ` ASC $ this - > db - > order_by('RegisteredUserID', 'DESC') / / Produces:
ORDER BY
  ` RegisteredUserID ` DESC

