4658

Tue Oct 12 2021 11:01:30 GMT+0100 (GMT+01:00)

 what does leave do in mysql

-- MySQL  -- Leave statement is used to immediately exit the loop.  [label]: LOOP     ...     -- terminate the loop     IF condition THEN         LEAVE [label];     END IF;     ... END LOOP;

