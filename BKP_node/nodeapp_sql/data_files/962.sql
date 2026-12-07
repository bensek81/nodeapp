962

Tue Oct 12 2021 10:55:12 GMT+0100 (GMT+01:00)

 eloquest how to select one specific column in database

/ / Eloquent: Get specific columns (not all the row).Pluck returns an array.Model::
where
('id', 1) - > pluck('name', 'surname');
/ / If you only want to get the result value: Model::
where
('id', 1) - > value('name');
$ result = DB:: Table('table_name') - >
select
('column1', 'column2') - >
where
('id', 1) - > get();
Model::
where
('id', 1) - > pluck('name', 'surname') - > all();
ModelName::
where
('a', 1) - > get([ 'column1', 'column2' ]);
ModelName:: find($ id, [ 'name', 'surname' ]);

