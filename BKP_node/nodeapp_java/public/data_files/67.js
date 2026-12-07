67

Tue Oct 12 2021 12:00:26 GMT+0000 (temps universel coordonné)

 Arraylist swap calues

public class ArrayListExample {
    public static void main(String[] args) {
        ArrayList < String > list = new ArrayList < > (Arrays.asList("a", "b", "c", "d", "e", "f"));
        System.out.println(list);
        Collections.swap(list, 1, 2);
        System.out.println(list);
    }
}
String temp = arr[1];
arr[1] = arr[2];
arr[2] = temp;

