42

Tue Oct 12 2021 12:00:23 GMT+0000 (temps universel coordonné)

 ArrayList Object[] toArray() method in java

import java.util.ArrayList;
import java.util.List;
public class ArrayListObjectToArrayMethodExample {
    public static void main(String[] args) {
        List < Integer > al = new ArrayList < Integer > ();
        al.add(12);
        al.add(14);
        al.add(16);
        al.add(18);
        al.add(20);
        Object[] obj = al.toArray();
        for (Object num: obj) {
            System.out.print(num + " ");
        }
    }
}

