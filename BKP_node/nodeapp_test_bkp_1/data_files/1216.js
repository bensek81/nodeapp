1216

Fri Oct 15 2021 11:21:58 GMT+0100 (GMT+01:00)

 java demo hashmap get

import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        HashMap < String, String > capitalCities = new HashMap < String, String > ();
        capitalCities.put("England", "London");
        capitalCities.put("Germany", "Berlin");
        capitalCities.put("Norway", "Oslo");
        capitalCities.put("USA", "Washington DC");
        System.out.println(capitalCities.get("England"));
    }
}

