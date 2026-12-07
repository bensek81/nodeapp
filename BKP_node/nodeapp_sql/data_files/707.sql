707

Tue Oct 12 2021 10:54:46 GMT+0100 (GMT+01:00)

 create table mysql query

# Creates a Simple User table # Uses an auto - incrementing primary key as userId CREATE TABLE user (
  userId INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100),
  password VARCHAR(100)
) ENGINE = InnoDB;
create table tutorials_tbl(
  tutorial_id INT NOT NULL AUTO_INCREMENT,
  tutorial_title VARCHAR(100) NOT NULL,
  tutorial_author VARCHAR(40) NOT NULL,
  submission_date DATE,
  PRIMARY KEY (tutorial_id)
);
# updated dec 2020 # Creates a Simple User table # Uses an auto - incrementing primary key as userId CREATE TABLE user (
  userId INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100),
  password VARCHAR(100)
) ENGINE = InnoDB;
-- 'CREATE TABLE' followed by the name of the table.  -- In round brackets, define the columns. CREATE TABLE `test_table`  (   id INT(10) PRIMARY KEY,			   username VARCHAR(50) NOT NULL );
CREATE TABLE IF NOT EXISTS ` sys_user_details ` (
  user_detail_id INT(11) AUTO_INCREMENT,
  user_id INT(11),
  name VARCHAR(100) NOT NULL,
  email VARCHAR(200) NOT NULL,
  education VARCHAR(100) DEFAULT NULL,
  skills VARCHAR(100) DEFAULT NULL,
  experience VARCHAR(100) DEFAULT NULL,
  CONSTRAINT PK_sys_user_details PRIMARY KEY (user_detail_id),
  CONSTRAINT FK_sys_user_details_user_id FOREIGN KEY (user_id) REFERENCES sys_user(user_id) ON
  UPDATE
    RESTRICT ON DELETE CASCADE
);
Imaginons que l & rsquo;
ont souhaite cr & eacute;
er une table utilisateur,
contenant "id",
"nom",
"prenom",
"email",
"date_naiss",
"pays" etc..La requ & ecirc;
te pour cr & eacute;
er cette table peut ressembler & agrave;
ceci: CREATE TABLE utilisateur (
  id INT PRIMARY KEY NOT NULL,
  nom VARCHAR(100),
  prenom VARCHAR(100),
  email VARCHAR(255),
  date_naissance DATE,
  pays VARCHAR(255),
  ville VARCHAR(255),
  code_postal VARCHAR(5),
  nombre_achat INT
) Voici des explications sur les colonnes cr & eacute;
& eacute;
es: id: identifiant unique qui est utilis & eacute;
comme cl & eacute;
primaire et qui n & rsquo;
est pas nulle nom: une colonne de type VARCHAR avec un maximum de 100 caract & egrave;
res prenom: idem mais pour le pr & eacute;
nom email: adresse email enregistr & eacute;
sous 255 caract & egrave;
res au maximum date_naissance: format AAAA - MM - JJ (exemple: 1973 -11 -17) pays: nom du pays 255 caract & egrave;
res au maximum ville: idem pour la ville code_postal: 5 caract & egrave;
res du code postal nombre_achat: nombre d & rsquo;
achat de cet utilisateur sur le site

