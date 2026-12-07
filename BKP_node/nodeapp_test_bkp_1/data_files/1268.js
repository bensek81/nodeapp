1268

Fri Oct 15 2021 11:22:04 GMT+0100 (GMT+01:00)

 java demo recursion

public class Main {
    public static void main(String[] args) {
        int result = sum(10);
        System.out.println(result);
    }
    public static int sum(int k) {
        if (k > 0) {
            return k + sum(k - 1);
        } else {
            return 0;
        }
    }
}

