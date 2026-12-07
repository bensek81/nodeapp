376

Tue Oct 12 2021 10:54:12 GMT+0100 (GMT+01:00)

 apex collection. delete members example

BEGIN APEX_COLLECTION.DELETE_MEMBER(p_collection_name = > 'EMPLOYEES_CL', p_seq = > '2');
-- sequence ID of the collection member to be deleted  	-- Deletes all members having 'ADMIN' for attr n&deg;5     APEX_COLLECTION.DELETE_MEMBERS(             p_collection_name => 'EMPLOYEE_CL',             p_attr_number => 5,             p_attr_value => 'ADMIN'); END;

