1716

Tue Oct 12 2021 10:56:30 GMT+0100 (GMT+01:00)

 joomla execute raw sql

$ db = JFactory:: getDbo();
$ sql = "UPDATE TableB SET TableB.value = (SELECT TableA.value FROM TableA WHERE TableA.name = TableB.name); $db->setQuery($sql); $db->execute(); $result = $db->loadObjectList(); print_r($result);

