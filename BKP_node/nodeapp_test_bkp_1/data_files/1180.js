1180

Fri Oct 15 2021 11:21:52 GMT+0100 (GMT+01:00)

 java demo arraylist remove

import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList < String > cars = new ArrayList < String > ();
        cars.add("Volvo");
        cars.add("BMW");
        cars.add("Ford");
        cars.add("Mazda");
        cars.remove(0);
        System.out.println(cars);
    }
}

