==============================
 jquery datatable returning current datetime  
==============================
{     title: "Date",// name      render: function (data, type, row) {//data         return moment(row.updatedDate).format('DD/MM/YYYY hh:mm:ss');     } }
  
==============================
2868 at  Tue Oct 12 2021 13:31:00 GMT+0100 (GMT+01:00)
==============================
