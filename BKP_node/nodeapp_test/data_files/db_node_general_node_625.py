==============================
 frameworks  nodejs  node pg array in  
==============================
client.query(
	"SELECT * FROM stooges WHERE name = ANY ($1)", [
		['larry', 'curly', 'moe']
	]
);  
==============================
625 at  Thu Oct 14 2021 20:41:33 GMT+0100 (GMT+01:00)
==============================
