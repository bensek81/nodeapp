1202

Fri Oct 15 2021 11:21:55 GMT+0100 (GMT+01:00)

 java demo constructor para2

//filename: Main.java
public class Main {
    int modelYear;
    String modelName;

    public Main(int year, String name) {
        modelYear = year;
        modelName = name;
    }

    public static void main(String[] args) {
        Main myCar = new Main(1969, "Mustang");
        System.out.println(myCar.modelYear + " " + myCar.modelName);
    }
}

