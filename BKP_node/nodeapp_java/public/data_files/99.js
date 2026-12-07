99

Tue Oct 12 2021 12:00:29 GMT+0000 (temps universel coordonné)

 Compare integers java sort

public class AgeComparatorDesc implements Comparator < Student > {
    @Override public int compare(Student o1, Student o2) {
        if (o1.age > o2.age) {
            return -1;
        } else if (o1.age < o2.age) {
            return 1;
        }
        return 0;
    }
}

