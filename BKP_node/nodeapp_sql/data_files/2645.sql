2645

Tue Oct 12 2021 10:58:03 GMT+0100 (GMT+01:00)

 oracle apex debug mode

f ? p = app: page: session:: YES / LEVELx::: -- x is between 1 (least detailed) and 9 (most detailed) f?p=100:1:&APP_SESSION.::YES f?p=100:1:&APP_SESSION.::LEVEL5 -- OR APEX_DEBUG.enable(p_level) -- OR APEX_SESSION.set_debug(p_session_id,p_level)    -- p_level: NULL to disable
DECLARE l_value varchar2(100): = 'test value';
l_long_msg VARCHAR2(32767): = 'output anything up to varchar2 limit';
BEGIN APEX_DEBUG_MESSAGE.ENABLE_DEBUG_MESSAGES(p_level = > 3);
-- 1 is most important     APEX_DEBUG_MESSAGE.LOG_MESSAGE(					-- Short message (4000 max)         p_message => 'l_value = ' || l_value, p_level => 1 );      APEX_DEBUG_MESSAGE.LOG_LONG_MESSAGE(         p_message => l_long_msg, p_level => 1 );   	-- Long message        APEX_DEBUG.INFO('Information message'); END;
SELECT
  adb.APEX_USER,
  adb.APPLICATION_ID,
  wal.APPLICATION_NAME,
  adb.PAGE_ID,
  adb.MESSAGE,
  adb.MESSAGE_TIMESTAMP,
  adb.PAGE_VIEW_ID,
  adb.SESSION_ID
FROM
  APEX_WORKSPACE_ACTIVITY_LOG wal
  INNER JOIN APEX_DEBUG_MESSAGES adb ON wal.DEBUG_PAGE_VIEW_ID = adb.PAGE_VIEW_ID;

