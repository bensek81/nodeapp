4159

Tue Oct 12 2021 11:00:38 GMT+0100 (GMT+01:00)

 sql server 2016 split string

SELECT
  value
FROM
  STRING_SPLIT('Lorem ipsum dolor sit amet.', ' ');
SELECT
  first_name,
  last_name,
  value phone
FROM
  sales.contacts CROSS APPLY STRING_SPLIT(phones, ',');
SELECT
  SUBSTRING(
    'please notify the sender at the e-mail address above',
    0,
    30 + charindex(
      ' ',
      SUBSTRING(
        'please notify the sender at the e-mail address above',
        31,
        len(
          'please notify the sender at the e-mail address above'
        )
      )
    )
  ) as part1,
  SUBSTRING(
    'please notify the sender at the e-mail address above',
    30 + charindex(
      ' ',
      SUBSTRING(
        'please notify the sender at the e-mail address above',
        31,
        len(
          'please notify the sender at the e-mail address above'
        )
      )
    ),
    len(
      'please notify the sender at the e-mail address above'
    )
  ) as part2

