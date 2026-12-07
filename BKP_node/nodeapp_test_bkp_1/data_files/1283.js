1283

Fri Oct 15 2021 11:22:05 GMT+0100 (GMT+01:00)

 java demo threads concurrency

public class Main extends Thread {
    public static int amount = 0;

    public static void main(String[] args) {
        Main thread = new Main();
        thread.start();
        System.out.println(amount);
        amount++;
        System.out.println(amount);
    }

    public void run() {
        amount++;
    }
}

