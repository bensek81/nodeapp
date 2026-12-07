4369

Tue Oct 12 2021 11:01:00 GMT+0100 (GMT+01:00)

 sqlalchemy orm duplicate

product_obj = products.all() [ 0 ] db.session.expunge(product_obj) # expunge the object
from
  session make_transient(product_obj) # http: / / docs.sqlalchemy.org / en / rel_1_1 / orm / session_api.html # sqlalchemy.orm.session.make_transient product_obj.product_uid = 'something' db.session.add(product_obj)

