1178

Fri Oct 15 2021 11:21:52 GMT+0100 (GMT+01:00)

 java demo arraylist integer

import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList < Integer > myNumbers = new ArrayList < Integer > ();
        myNumbers.add(10);
        myNumbers.add(15);
        myNumbers.add(20);
        myNumbers.add(25);
        for (int i: myNumbers) {
            System.out.println(i);
        }
    }
}

