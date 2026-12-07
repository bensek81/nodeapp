3960

Tue Oct 12 2021 11:00:18 GMT+0100 (GMT+01:00)

 sql insert inserted id

-- Never use @@identity or scope_identity() -- they can not always be relied upon  DECLARE @Ids_tbl TABLE ([id] INT); -- Requires table. use variable for scope INSERT INTO [sometable] ([ColA],[ColB]) OUTPUT INSERTED.ID INTO @Ids_tbl(id) VALUES ('valA','valB');  SELECT [id] FROM @Ids_tbl; -- <-- Id(s) in here

