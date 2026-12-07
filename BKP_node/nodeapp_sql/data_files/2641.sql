2641

Tue Oct 12 2021 10:58:02 GMT+0100 (GMT+01:00)

 oracle apex collection delete member

BEGIN APEX_COLLECTION.DELETE_MEMBER(p_collection_name = > 'EMPLOYEES_CL', p_seq = > '2');
-- sequence ID of the collection member to be deleted  	-- Deletes all members having 'ADMIN' for attr n&deg;5     APEX_COLLECTION.DELETE_MEMBERS(             p_collection_name => 'EMPLOYEE_CL',             p_attr_number => 5,             p_attr_value => 'ADMIN'); END;
BEGIN APEX_COLLECTION.DELETE_COLLECTION(p_collection_name = > 'EMPLOYEE_CL');
-- All collections belonging to current session     APEX_COLLECTION.DELETE_ALL_COLLECTIONS_SESSION;     -- All collections belonging to current user     APEX_COLLECTION.DELETE_ALL_COLLECTIONS; END;

