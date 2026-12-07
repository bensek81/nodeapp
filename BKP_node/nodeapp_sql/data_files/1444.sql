1444

Tue Oct 12 2021 10:56:01 GMT+0100 (GMT+01:00)

 how to print a pattern in mysql

DECLARE @ var int -- Declare SELECT @var = 5                -- Initialization WHILE @var > 0                 -- condition BEGIN                          -- Begin PRINT replicate('* ', @var)    -- Print SET @var = @var - 1            -- decrement END                            -- END

