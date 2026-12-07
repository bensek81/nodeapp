3952

Tue Oct 12 2021 11:00:18 GMT+0100 (GMT+01:00)

 sql injection

-- Examples of SQL injections: " or ""=" 105 OR 1=1
$ value = "your value here";
try { $ pdo = new PDO($ dsn, $ username, $ password, $ > drivers);
} catch (\ PDOException $ e) { echo 'Connection Failed: '.$ e - > getMessage();
} $ sql = "INSERT INTO `my_db` SET `field` = ? ";
$ stmt = $ this - > pdo - > prepare($ sql);
$ stmt - > bindValue(1, $ value, PDO:: PARAM_STR);
$ stmt - > execute();
$ stmt = null;
String tableName;
switch(PARAM): case
  "Value1": tableName = "fooTable";
break;
case
  "Value2": tableName = "barTable";
break;
...default: throw new InputValidationException(
  "unexpected value provided"

