397

Tue Oct 12 2021 10:54:14 GMT+0100 (GMT+01:00)

 async await mysql nodejs

const mysql = require('mysql');
/ /
or use import if you use TS const util = require('util');
const conn = mysql.createConnection({ yourHOST / USER / PW / DB });
/ / node native promisify const query = util.promisify(conn.query).bind(conn);
(
  async () = > { try { const rows = await query('select count(*) as count from file_managed');
console.log(rows);
} finally { conn.
end();
} }
)()

