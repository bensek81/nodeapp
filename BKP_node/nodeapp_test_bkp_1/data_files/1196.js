1196

Fri Oct 15 2021 11:21:54 GMT+0100 (GMT+01:00)

 java demo class inner3

class OuterClass {
    int x = 10;

    static class InnerClass {
        int y = 5;
    }
}

public class Main {
    public static void main(String[] args) {
        OuterClass.InnerClass myInner = new OuterClass.InnerClass();
        System.out.println(myInner.y);
    }
}

