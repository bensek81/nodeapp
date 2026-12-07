55

Tue Oct 12 2021 12:00:24 GMT+0000 (temps universel coordonné)

 ArrayList listIterator() method in java

import java.util.ArrayList;
import java.util.ListIterator;
public class ArrayListListIteratorMethodExample {
    public static void main(String[] args) {
        ArrayList < String > al = new ArrayList < String > ();
        al.add("plum");
        al.add("apple");
        al.add("orange");
        al.add("mango");
        al.add("pineapple");
        System.out.println(al);
        ListIterator < String > iterate = al.listIterator(1);
        while (iterate.hasNext()) {
            String str = iterate.next();
            System.out.println(str);
        }
    }
}
example on listIterator() method IndexOutOfBoundsException
import java.util.ArrayList;
import java.util.ListIterator;
public class ArrayListListIteratorMethodExample {
    public static void main(String[] args) {
        ArrayList < String > al = new ArrayList < String > ();
        al.add("plum");
        al.add("apple");
        al.add("orange");
        al.add("mango");
        al.add("pineapple");
        System.out.println(al);
        ListIterator < String > iterate = al.listIterator(5);
        System.out.println(iterate.hasNext());
        iterate = al.listIterator(6);
    }
}

