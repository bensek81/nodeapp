2091

Tue Oct 12 2021 10:57:09 GMT+0100 (GMT+01:00)

 mysql disable query caching

#
set
  these in your my.cnf query_cache_type = 0 query_cache_size = 0 # then restart mysql sudo / etc / init.d / mysql restart

