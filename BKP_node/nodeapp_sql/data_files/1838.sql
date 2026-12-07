1838

Tue Oct 12 2021 10:56:41 GMT+0100 (GMT+01:00)

 missing from-clause entry for table

SELECT     AcId, AcName, PldepPer, RepId, CustCatg, HardCode, BlockCust, CrPeriod, CrLimit,     BillLimit, Mode, PNotes, gtab82.memno  FROM    VCustomer AS v1 INNER JOIN       gtab82 ON gtab82.memacid = v1.AcId  WHERE (AcGrCode = '204' OR CreDebt = 'True')  AND Masked = 'false' ORDER BY AcName

