==============================
 frameworks  nodejs  nodejs redis setex  
==============================
async function upsert(table, data) {
  let key = table;
  if (data && data.id) {
    key = key + '_' + data.id;
  }

  client.setex(key, 10, JSON.stringify(data));
  return true;
}
  
==============================
801 at  Thu Oct 14 2021 20:41:53 GMT+0100 (GMT+01:00)
==============================
