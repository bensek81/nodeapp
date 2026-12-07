1702

Tue Oct 12 2021 10:56:28 GMT+0100 (GMT+01:00)

 java sql insert return id

Resultset result;
PreparedStatement prep;
String query = "INSERT INTO myRel (data) VALUES (?)";
prep = db.prepareStatement(query, Statement.RETURN_GENERATED_KEYS);
result = prep.getGeneratedKeys();
if(result.next() & & result ! = null) { System.out.println("Key: " + result.getInt(1));
}
else { System.out.println("No, Nop nada");
}

