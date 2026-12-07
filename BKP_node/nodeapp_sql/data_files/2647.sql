2647

Tue Oct 12 2021 10:58:03 GMT+0100 (GMT+01:00)

 oracle apex delete collections

BEGIN APEX_COLLECTION.DELETE_COLLECTION(p_collection_name = > 'EMPLOYEE_CL');
-- All collections belonging to current session     APEX_COLLECTION.DELETE_ALL_COLLECTIONS_SESSION;     -- All collections belonging to current user     APEX_COLLECTION.DELETE_ALL_COLLECTIONS; END;

