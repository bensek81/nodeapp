641

Tue Oct 12 2021 10:54:39 GMT+0100 (GMT+01:00)

 create a plsql function and call

CREATE
OR REPLACE FUNCTION welcome_msgJune (p_name IN VARCHAR2) RETURN VAR.CHAR2 IS BEGIN RETURN (
  & lsquo;
Welcome & lsquo;
| | p_name
);
END;
/ DECLARE lv_msg VARCHAR2(250);
BEGIN lv_msg: = welcome_msg_func (
  & lsquo;
Guru99 & rsquo;
);
dbms_output.put_line(lv_msg);
END;
SELECT
  welcome_msg_func(
    & lsquo;
Guru99:
)
FROM
  DUAL;

