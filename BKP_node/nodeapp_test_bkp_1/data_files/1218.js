1218

Fri Oct 15 2021 11:21:58 GMT+0100 (GMT+01:00)

 java demo hashmap loop keyvalue

import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        HashMap < String, String > capitalCities = new HashMap < String, String > ();
        capitalCities.put("England", "London");
        capitalCities.put("Germany", "Berlin");
        capitalCities.put("Norway", "Oslo");
        capitalCities.put("USA", "Washington DC");

        for (String i: capitalCities.keySet()) {
            System.out.println("key: " + i + " value: " + capitalCities.get(i));
        }
    }
}

