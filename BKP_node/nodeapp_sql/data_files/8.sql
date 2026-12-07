8

Tue Oct 12 2021 10:53:33 GMT+0100 (GMT+01:00)

 @sqlresultsetmapping

@ NamedNativeQuery(
  name = "Schedules",
  query = "SELECT * FROM schedule_days WHERE employeeId = 8",
  resultSetMapping = "ScheduleResult"
) @ SqlResultSetMapping(
  name = "ScheduleResult",
  classes = { @ ConstructorResult(
    targetClass = com.baeldung.sqlresultsetmapping.ScheduledDay.class,
    columns = { @ ColumnResult(name = "id", type = Long.class),
    @ ColumnResult(name = "employeeId", type = Long.class),
    @ ColumnResult(name = "dayOfWeek") }
  ) }
)

