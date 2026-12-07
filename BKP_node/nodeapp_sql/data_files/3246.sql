3246

Tue Oct 12 2021 10:59:06 GMT+0100 (GMT+01:00)

 postgresql datetrunc too slow

CREATE INDEX ON test (date_trunc('day', updated_at));
/*If updated_at is a timestamp without time zone, that will work fine.  For a timestamp with time zone, you'll have to specify a time zone,  because otherwise the result will depend on the session time zone,  which makes it unusable for an index:*/
CREATE INDEX ON test (date_trunc('day', updated_at AT TIME ZONE 'UTC'));

