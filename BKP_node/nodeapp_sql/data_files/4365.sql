4365

Tue Oct 12 2021 11:01:00 GMT+0100 (GMT+01:00)

 sqlalchemy get schema from database

from
  sqlalchemy import MetaData,
  create_engine CONN = create_engine(DB_URL, client_encoding = "UTF-8") META_DATA = MetaData(bind = CONN, reflect = True) USERS_TABLE = META_DATA.tables [ 'users' ]

