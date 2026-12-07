3439

Tue Oct 12 2021 10:59:26 GMT+0100 (GMT+01:00)

 regex mongoose

db.products.find({ description: { $ regex: / string /, $ options: 'si' } }) db.products.find(
  { 'description.key': { $ regex: / string /,
  $ options: 'si' } }
) db.products.find({ "name": { $ regex: "Cola", $ options: "i" } })

