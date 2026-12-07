==============================
 hide search in datatable  
==============================
Three ways of doing are:  For DataTables >=1.10, use: 	$('table').dataTable({searching: false, paging: false, info: false});  For DataTables <1.10, use: 	$('table').dataTable({bFilter: false, bInfo: false});  or using pure CSS: 	.dataTables_filter, .dataTables_info { display: none; }
  
==============================
1506 at  Tue Oct 12 2021 13:28:41 GMT+0100 (GMT+01:00)
==============================
