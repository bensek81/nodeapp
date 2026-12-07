526

Tue Oct 12 2021 10:54:27 GMT+0100 (GMT+01:00)

 clear query cache sql server

DBCC FREEPROCCACHE DBCC DROPCLEANBUFFERS DBCC DROPCLEANBUFFERS clears clean (unmodified) pages
from
  the buffer pool Precede that with a CHECKPOINT to flush any dirty pages to disk first DBCC FLUSHPROCINDB clears execution plans for that database

