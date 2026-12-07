1807

Tue Oct 12 2021 11:39:44 GMT+0000 (temps universel coordonné)

 delay without blocking

void millisdelay(long intervaltime) {
        long thetimenow = millis();
        while (millis() < thetimenow + intervaltime) { // nothing but wait   } } millisdelay(5000); // delay 5000 seconds

