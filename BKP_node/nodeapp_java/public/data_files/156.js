156

Tue Oct 12 2021 12:00:35 GMT+0000 (temps universel coordonné)

 Get the last Friday of a month in Java

LocalDate now = LocalDate.now();
LocalDate lastFriday = now.with(TemporalAdjusters.lastInMonth(DayOfWeek.FRIDAY));

