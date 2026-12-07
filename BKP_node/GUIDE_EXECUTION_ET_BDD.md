# Guide complet d'exécution et d'accès aux bases de données (`E:\BKP_node\BKP_node`)

Ce guide explique pas à pas comment ouvrir le terminal sous Windows, démarrer et interroger la base de données MariaDB/MySQL, et exécuter chacun des projets `nodeapp_*` et scripts `Crawling/`.

> **PRÉREQUIS OBLIGATOIRE AVANT TOUTE EXÉCUTION :**  
> MariaDB est arrêté par défaut (il ne tourne pas en service Windows automatique). **Vous devez impérativement démarrer le serveur MariaDB avant de lancer un projet `nodeapp_*`**, sinon les pages liées à la base de données échoueront (`ECONNREFUSED`).
>
> Commande à exécuter une fois dans PowerShell :
> ```powershell
> powershell -ExecutionPolicy Bypass -File E:\BKP_node\tools\start-mariadb.ps1
> ```
> *(Ce script lance `mariadbd.exe` en arrière-plan et vérifie qu'il répond `mysqld is alive`. Pour l'arrêter ensuite : `powershell -ExecutionPolicy Bypass -File E:\BKP_node\tools\stop-mariadb.ps1`)*

---

## 1. Comment ouvrir le terminal (PowerShell)

Vous avez trois méthodes simples sous Windows :

1. **Depuis l'Explorateur de fichiers (le plus rapide) :**
   - Ouvrez le dossier `E:\BKP_node\BKP_node` (ou le sous-dossier du projet voulu).
   - Cliquez dans la barre d'adresse en haut, tapez `powershell`, puis appuyez sur **Entrée**.
2. **Via le menu Windows :**
   - Appuyez sur `Win + X`, puis choisissez **Terminal** ou **Windows PowerShell**.
   - Déplacez-vous ensuite dans le dossier avec :
     ```powershell
     cd E:\BKP_node\BKP_node
     ```
3. **Depuis VS Code :**
   - Ouvrez le dossier dans VS Code, puis appuyez sur `Ctrl + ù` (ou menu *Terminal → New Terminal*).

---

## 2. Base de données (MariaDB 10.11 portable)

Une instance portable de **MariaDB 10.11.10 LTS** (compatible MySQL 8.0) a été installée dans :
- **Binaires :** `E:\BKP_node\tools\mariadb\bin\`
- **Données :** `E:\BKP_node\tools\mariadb-data\`

### 2.1 Démarrer, vérifier et arrêter le serveur SQL

- **Démarrer la base de données :**
  ```powershell
  powershell -ExecutionPolicy Bypass -File E:\BKP_node\tools\start-mariadb.ps1
  ```
- **Vérifier si la base répond :**
  ```powershell
  & "E:\BKP_node\tools\mariadb\bin\mariadb-admin.exe" -h 127.0.0.1 -u root -p123 ping
  ```
  *(Réponse attendue : `mysqld is alive`)*
- **Arrêter proprement la base de données :**
  ```powershell
  powershell -ExecutionPolicy Bypass -File E:\BKP_node\tools\stop-mariadb.ps1
  ```

### 2.2 Accéder à la base de données en ligne de commande (CLI)

Ouvrez un terminal PowerShell et connectez-vous au client SQL :
```powershell
& "E:\BKP_node\tools\mariadb\bin\mariadb.exe" -h 127.0.0.1 -u root -p123
```

Une fois dans l'invite `MariaDB [(none)]>`, voici les commandes utiles :
```sql
-- Lister toutes les bases de données
SHOW DATABASES;

-- Sélectionner une base (ex. C++)
USE db_cpp;

-- Lister les tables de la base sélectionnée
SHOW TABLES;

-- Voir la structure d'une table
DESCRIBE general_cpp;

-- Compter le nombre d'enregistrements
SELECT COUNT(*) FROM general_cpp;

-- Rechercher des exemples (les 10 premiers)
SELECT id, title, link FROM general_cpp LIMIT 10;

-- Quitter la console SQL
EXIT;
```

### 2.3 Accéder via un outil graphique (DBeaver, HeidiSQL, TablePlus, MySQL Workbench)

Utilisez les paramètres de connexion suivants :
- **Type :** MariaDB / MySQL
- **Hôte (Host) :** `127.0.0.1` *(préférez `127.0.0.1` à `localhost` sous Windows/Node 26)*
- **Port :** `3306`
- **Utilisateur :** `root`
- **Mot de passe :** `123`

### 2.4 Importer ou sauvegarder un fichier `.sql`

* **Exporter (sauvegarde) :**
  ```powershell
  & "E:\BKP_node\tools\mariadb\bin\mariadb-dump.exe" -h 127.0.0.1 -u root -p123 db_cpp > E:\sauvegarde_db_cpp.sql
  ```
* **Importer un fichier `.sql` :**
  ```powershell
  cmd /c "`"E:\BKP_node\tools\mariadb\bin\mariadb.exe`" -h 127.0.0.1 -u root -p123 db_cpp < `"E:\fichier.sql`""
  ```

### 2.5 Liste des 15 bases importées

| Base de données | Table principale | Nombre de lignes | Tables partagées incluses |
| :--- | :--- | :---: | :--- |
| `db_cpp` | `general_cpp` | 4 327 | `crud`, `general_keywords`, `images`, `registration`, `search` |
| `db_css` | `general_css` | 4 828 | idem |
| `db_html` | `general_html` | 4 248 | idem |
| `db_java` | `general_java` | 4 275 | idem |
| `db_javascript` | `general_javascript` | 4 781 | idem |
| `db_php` | `general_php` | 5 329 | idem |
| `db_python` | `general_python` | 4 738 | idem |
| `db_shell` | `general_shell` | 5 131 | idem |
| `db_sql` | `general_sql` | 4 748 | idem |
| `db_node` | `general_node` | 1 004 | idem |
| `db_tryit` | `general_tryit` | 1 589 | idem |
| `db_express` | `general_express` | 277 | idem |
| `db_jquery` | `general_jquery` | 1 095 | idem |
| `db_react` | `general_react` | 2 096 | idem |
| `db_test` | `general_test` | 327 | `crud`, `general_gw`, `general_keywords`, `general_users`, `images`, `registration`, `search` |

---

## 3. Exécuter les applications web (`nodeapp_*`)

> **Important :** démarrez d'abord MariaDB (`start-mariadb.ps1`) avant de lancer un projet `nodeapp_*`.  
> Optimisations appliquées : `express-prettier` (activé uniquement avec `?beautify=yes`), `nodemailer` et `multer` sont chargés à la demande, MongoDB échoue rapidement après 2 s si non démarré, et les listes (`/crud/read`, `/links/links-list`, `/users/user-list`, `/file/files`) sont limitées/optimisées pour éviter la saturation mémoire. Le démarrage prend généralement **3 à 17 secondes** selon le cache disque de `E:`.

### 3.1 Commande de lancement standard
```powershell
cd E:\BKP_node\BKP_node\nodeapp_cpp
npm start
```
- **Mode développement (redémarrage auto avec `nodemon`) :**
  ```powershell
  npm run live
  ```
- **Lancer plusieurs applications en même temps** (si deux dossiers utilisent le même port par défaut, par exemple `3000`, changez la variable `PORT`) :
  ```powershell
  $env:PORT = "3020"
  npm start
  ```
- **Arrêter un serveur Node.js :** appuyez sur `Ctrl + C` dans le terminal.

### 3.2 Tableau de tous les répertoires `nodeapp_*`

| Répertoire | Base MySQL utilisée | Port par défaut | URL de recherche principale |
| :--- | :--- | :---: | :--- |
| `nodeapp_cpp` | `db_cpp` | `3000` | `http://localhost:3000/crud/search` |
| `nodeapp_css` | `db_css` | `3000` | `http://localhost:3000/crud/search` |
| `nodeapp_html` | `db_html` | `3000` | `http://localhost:3000/crud/search` |
| `nodeapp_java` | `db_java` | `3000` | `http://localhost:3000/crud/search` |
| `nodeapp_python` | `db_python` | `3000` | `http://localhost:3000/crud/search` |
| `nodeapp_shell_bkp_1` | `db_shell` (+ MongoDB optionnel) | `3000` | `http://localhost:3000/crud/search` |
| `nodeapp_sql` | `db_sql` | `3001` | `http://localhost:3001/search/search` |
| `nodeapp_js` | `db_javascript` | `3002` | `http://localhost:3002/crud/search` |
| `nodeapp_php` | `db_php` | `3003` | `http://localhost:3003/crud/search` |
| `nodeapp_shell` | `db_shell` | `3006` | `http://localhost:3006/crud/search` |
| `nodeapp_nodejs` | `db_node` | `3010` | `http://localhost:3010/crud/search` |
| `nodeapp_test` | `db_javascript` | `3014` | `http://localhost:3014/search` |
| `nodeapp_test_bkp_1` | `db_shell` | `3014` | `http://localhost:3014/search` |
| `nodeapp_test_bkp_2` | `db_test` | `3014` | `http://localhost:3014/search` |
| `nodeapp_tryit` | `db_tryit` | `3015` | `http://localhost:3015/crud/search` |

### 3.3 Principales pages / routes disponibles dans chaque application

Une fois le serveur lancé (remplacez `3000` par le port de votre projet) :
- **Accueil :** `http://localhost:3000/`
- **Recherche de snippets :** `/crud/search` (ou `/search/search` pour `nodeapp_sql`, `/search` pour `nodeapp_test*`)
- **Ajouter un snippet :** `http://localhost:3000/crud/form`
- **Afficher / Modifier / Supprimer :** `http://localhost:3000/crud/read`
- **Liste et recherche avancée des liens :** `http://localhost:3000/links/links-list` et `http://localhost:3000/links/link-search`
- **Liste utilisateurs / table `search` :** `http://localhost:3000/users/user-list`
- **Importer/vérifier les fichiers `work_on_files/` :** `http://localhost:3000/file/checkData` et `http://localhost:3000/file/files`
- **Mots-clés :** `http://localhost:3000/keywords`
- **Authentification :** `http://localhost:3000/register`, `http://localhost:3000/login`, `http://localhost:3000/dashboard`, `http://localhost:3000/logout`
- **Upload d'image :** `http://localhost:3000/store-image` et `http://localhost:3000/display-image`
- **Formulaire e-mail :** `http://localhost:3000/send-mail` *(nécessite `$env:SMTP_USER` et `$env:SMTP_PASS` pour un envoi réel)*
- **Exemple AJAX :** `http://localhost:3000/ajax`

> **Note MongoDB :** les routes MongoDB (`/crud_mongo`, `/user`, `/fetch`) sont désactivées partout sauf dans `nodeapp_shell_bkp_1`. Si vous souhaitez les utiliser, démarrez un serveur MongoDB sur `localhost:27017`.

---

## 4. Exécuter les scripts de scraping (`Crawling\Example1` à `Example11`)

Chaque sous-dossier contient des scripts Node.js autonomes (`node <nom_du_script>.js`).
Pour exécuter un script :
```powershell
cd E:\BKP_node\BKP_node\Crawling\Example10
node ex4.js
```

| Dossier | Scripts disponibles | Description |
| :--- | :--- | :--- |
| `Crawling\Example1` | `ex1.js`, `ex2.js`, `ex3.js`, `main.js`, `dbworker.js` | Exemples `crawler` / `axios` + téléchargement d'image. *(Note : `main.js` + `dbworker.js` requièrent `firebase-admin` et de vraies clés Firebase pour écrire dans Firestore).* |
| `Crawling\Example2` | `ex1.js` | Exemple simple de crawler récursif. |
| `Crawling\Example3` | `ex1.js`, `ex1_extension.js`, `ex3.js`, `ex4.js` | Scraping Node.js depuis `codegrepper.com` / `iban.com` vers `node_q_r/`. |
| `Crawling\Example4` | `ex3.js`, `ex4.js` | Scraping tutoriels JavaScript W3Schools (`js_w3s_q_r/`). |
| `Crawling\Example5` | `ex3.js`, `ex4.js`, `ex5.js`, `ex6.js`, `ex7.js` | Scraping PHP W3Schools et Express CodeGrepper (`node_express_q_r/`). |
| `Crawling\Example6` | `ex3.js`, `ex4.js`, `ex5.js`, `main.js`, `bundle.js`, `read.js` | Scraping React & jQuery (`react_q_r/`, `jquery_w3s_q_r/`). |
| `Crawling\Example7` | `ex3.js`, `ex4.js`, `ex5.js` | Scraping SQL W3Schools & jQuery CodeGrepper (`sql_w3s_q_r/`, `jquery_q_r/`). |
| `Crawling\Example8` | `ex3.js`, `ex4.js` | Scraping Bootstrap W3Schools (`bootstrap_w3s_q_r/`). |
| `Crawling\Example9` | `ex3.js`, `ex4.js` | Scraping CSS W3Schools (`css_w3s_q_r/`). |
| `Crawling\Example10` | `ex3.js`, `ex4.js` | Scraping Java W3Schools (`java_w3s_q_r/`). |
| `Crawling\Example11` | `ex3.js`, `ex4.js` | Scraping Python W3Schools (`python_w3s_q_r/`). |

*(Note : les sites externes comme `codegrepper.com` ou `w3schools.com` peuvent limiter les requêtes automatisées ou avoir changé leur structure HTML depuis 2021).*

---

## 5. Dossiers d'archives non exécutables sous Windows

- **`E:\BKP_node\BKP_node\the_database_backup`** : contient les dumps `.sql` d'origine (déjà importés dans MariaDB) ainsi qu'une archive `base.zip` et une ancienne copie `bkp_node`.
- **`E:\BKP_node\BKP_node\Bash_Files`** : sauvegarde de vos fichiers shell Ubuntu (`tmp_bash_aliases_22_10_2021`, `tmp_bashrc_22_10_2021`, `tmp_history_22_10_2021.sh`).
- **`E:\BKP_node\BKP_node\UBUNTU_NODE`** : copie des binaires et en-têtes Linux Node.js (`10.16.0`, `10.19.0`, `14.18.1`), non exécutables directement sous Windows.
