986

Tue Oct 12 2021 10:55:14 GMT+0100 (GMT+01:00)

 execute sql stored procedure in powershell

$ rrex = Invoke - Sqlcmd - ServerInstance "OurServer" - Database "OurDatabase" - Query "EXEC stpGetData" foreach ($ rrec in $ rrex) { if ($ rrec.IdVar - notmatch "V-[1-8]{1}") { $ rrec.Id } }

