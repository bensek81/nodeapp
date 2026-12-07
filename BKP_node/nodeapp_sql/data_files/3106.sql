3106

Tue Oct 12 2021 10:58:51 GMT+0100 (GMT+01:00)

 pl sql trigger determine if insert or update or delete

CREATE
OR REPLACE TRIGGER Audit_emp AFTER INSERT
OR
UPDATE
  OR DELETE ON Emp_tab FOR EACH ROW DECLARE Time_now DATE;
Terminal CHAR(10);
BEGIN -- get current time, and the terminal of the user:       Time_now := SYSDATE;       Terminal := USERENV('TERMINAL');       -- record new employee primary key       IF INSERTING THEN           INSERT INTO Audit_table             VALUES (Audit_seq.NEXTVAL, User, Time_now,                Terminal, 'Emp_tab', 'INSERT', :new.Empno);    -- record primary key of the deleted row:       ELSIF DELETING THEN                                     INSERT INTO Audit_table             VALUES (Audit_seq.NEXTVAL, User, Time_now,                Terminal, 'Emp_tab', 'DELETE', :old.Empno);    -- for updates, record the primary key    -- of the row being updated:       ELSE           INSERT INTO Audit_table             VALUES (audit_seq.NEXTVAL, User, Time_now,                Terminal, 'Emp_tab', 'UPDATE', :old.Empno);       -- and for SAL and DEPTNO, record old and new values:          IF UPDATING ('SAL') THEN             INSERT INTO Audit_table_values                VALUES (Audit_seq.CURRVAL, 'SAL',                   :old.Sal, :new.Sal);           ELSIF UPDATING ('DEPTNO') THEN             INSERT INTO Audit_table_values                VALUES (Audit_seq.CURRVAL, 'DEPTNO',                   :old.Deptno, :new.DEPTNO);          END IF;       END IF; END;

