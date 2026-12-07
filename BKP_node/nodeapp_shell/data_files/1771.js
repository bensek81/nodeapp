1771

Mon Oct 04 2021 19:27:50 GMT+0100 (GMT+01:00)

  code-examples  javascript  react native confirm dialog  ?

import {
    Alert
} from "react-native";
Alert.alert("Alert Title", "My Alert Msg", [{
    text: "Ask me later",
    onPress: () => console.log("Ask me later pressed")
}, {
    text: "Cancel",
    onPress: () => console.log("Cancel Pressed"),
    style: "cancel"
}, {
    text: "OK",
    onPress: () => console.log("OK Pressed")
}]);

