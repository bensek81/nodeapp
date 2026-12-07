3100

Tue Oct 12 2021 10:58:50 GMT+0100 (GMT+01:00)

 pl sql escape &

-- syntax (This is specifically for PLSQL) ||CHR(38)||  -- example (You want: 'This symbol, &, works!') 'This symbol, '||CHR(38)||', works!'  -- Note: You could also use the "SET DEFINE ~;" code. Please see the  -- reference/source (URL) for more details

