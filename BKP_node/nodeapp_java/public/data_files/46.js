46

Tue Oct 12 2021 12:00:24 GMT+0000 (temps universel coordonné)

 ArrayList clone() method in java

import java.util.ArrayList;
public class ArrayListCloneMethodExample {
    public static void main(String[] args) {
            ArrayList < String > al = new ArrayList < String > ();
            al.add("violet");
            al.add("indigo");
            al.add("blue");
            al.add("green");
            al.add("yellow");
            System.out.println("ArrayList before using clone() method: " + al); // create another ArrayList and copy       ArrayList<String> arrClone = new ArrayList<String>();       arrClone = (ArrayList)al.clone();       System.out.println("ArrayList after using clone() method: " + arrClone);    } }

