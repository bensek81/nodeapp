4376

Tue Oct 12 2021 11:01:01 GMT+0100 (GMT+01:00)

 sqlite busy: database is locked

SQLITE_BUSY means that another database connection (probably in another process) is using the database in a way that prevents you
from
  using it.SQLITE_LOCKED means the source of contention is internal
  and comes
from
  the same database connection that received the SQLITE_LOCKED error.

