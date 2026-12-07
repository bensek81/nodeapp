157

Tue Oct 12 2021 12:00:35 GMT+0000 (temps universel coordonné)

 Get the last day of a month in Java

LocalDate now = LocalDate.now();
LocalDate lastDay = now.with(TemporalAdjusters.lastDayOfMonth());

