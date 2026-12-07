2591

Tue Oct 12 2021 10:57:57 GMT+0100 (GMT+01:00)

 on update current timestamp jpa

@Temporal(TemporalType.TIMESTAMP) @Column(name = "edit_timestamp",          updatable = false         columnDefinition="TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP") private Date editTimestamp;

