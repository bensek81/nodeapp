381

Tue Oct 12 2021 10:54:12 GMT+0100 (GMT+01:00)

 apex enable debug session

-- Enable degugging for a specific, running session APEX_SESSION.set_debug (     p_session_id => 1234, 	p_level => APEX_DEBUG.c_log_level_info );   -- set NULL to disable debugging COMMIT;

