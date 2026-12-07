1648

Tue Oct 12 2021 10:56:23 GMT+0100 (GMT+01:00)

 insert query in ci

$ data = array('title' = > $ title, 'name' = > $ name, 'date' = > $ date);
$ this - > db - >
where
('id', $ id);
$ this - > db - >
update
('mytable', $ data);
function order_summary_insert() $ OrderLines = $ this - > input - > post('orderlines');
$ CustomerName = $ this - > input - > post('customer');
$ data = array(
  'OrderLines' = > $ OrderLines,
  'CustomerName' = > $ CustomerName
);
$ this - > db - > insert('Customer_Orders', $ data);
} $ this - > db - > like('title', 'match');
$ this - > db - > or_like('body', $ match);
/ /
WHERE
  ` title ` LIKE '%match%' ESCAPE '!'
  OR ` body ` LIKE '%match%' ESCAPE '!'

