1743

Tue Oct 12 2021 10:56:32 GMT+0100 (GMT+01:00)

 left join in codeigniter query builder

$ this - > db - >
select
('p.id, p.photo, p.desc, info.desc');
$ this - > db - >
from
('products as p');
$ this - > db - >
join(
  'lang_info as info',
  'info.id=p.id and info.lang='.$ this - > lang,
  'left'
);
$ this - > db - >
where
('p.id', $ this - > product_id);
$ this - > db - > where_in('info.name', [ 'good', 'bad' ]);

