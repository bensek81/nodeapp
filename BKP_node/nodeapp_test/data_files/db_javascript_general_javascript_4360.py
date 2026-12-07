==============================
 sequelize pagination postgres  
==============================
const limit = 10; const offset = (req.body.page - 1) * limit;  const result = await Posts.findAndCountAll({   offset: offset,   limit: limit,   order: [     ['date', 'ASC']   ] });
  
==============================
4360 at  Tue Oct 12 2021 13:33:32 GMT+0100 (GMT+01:00)
==============================
