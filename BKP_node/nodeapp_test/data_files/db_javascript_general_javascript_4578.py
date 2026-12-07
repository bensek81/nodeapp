==============================
 typeerror undefined is not an object (evaluating 'navigation.navigate')  
==============================
import { useNavigation } from '@react-navigation/native';  function NotificationsScreen() { const navigation = useNavigation();  return( <Button         onPress={() => navigation.navigate('Notifications')}         title="Go to notifications"       /> ); }
  
==============================
4578 at  Tue Oct 12 2021 13:33:54 GMT+0100 (GMT+01:00)
==============================
