1220

Fri Oct 15 2021 11:21:59 GMT+0100 (GMT+01:00)

 java demo hashmap remove

import java.util.HashMap;

public class Main {
    public static void main(String[] args) {
        HashMap < String, String > capitalCities = new HashMap < String, String > ();
        capitalCities.put("England", "London");
        capitalCities.put("Germany", "Berlin");
        capitalCities.put("Norway", "Oslo");
        capitalCities.put("USA", "Washington DC");
        capitalCities.remove("England");
        System.out.println(capitalCities);
    }
}

