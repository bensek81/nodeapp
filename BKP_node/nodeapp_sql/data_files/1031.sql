1031

Tue Oct 12 2021 10:55:19 GMT+0100 (GMT+01:00)

 fk in insert mysql

INSERT INTO
  joke(joke_text, joke_date, author_id)
VALUES
  (
    & lsquo;
Humpty Dumpty had a great fall.& rsquo;
,
& lsquo;
1899 & ndash;
03 & ndash;
13 & rsquo;
,
(
  SELECT
    id
  FROM
    author
  WHERE
    author_name = & lsquo;
Famous Anthony & rsquo;
)
);

