#!/usr/bin/env node
'use strict';

/**
 * ============================================================================
 * FICHIER : migration-to-firebase/migrate.js
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Ce script Node.js migre en une seule fois (ou par lots quotidiens pour
 *    respecter le plan gratuit Spark) les 15 anciennes bases de données MariaDB
 *    (cpp, css, html, java, javascript, php, python, shell, sql, node, tryit,
 *    test, express, jquery, react) vers Cloud Firestore.
 *    Si le serveur MariaDB local ne répond pas, le script essaie de le démarrer
 *    automatiquement, puis utilise les sauvegardes .sql en dernier recours.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    - Il lit les tables MariaDB `general_<categorie>`, `general_keywords`,
 *      `links` et `search` dans `E:\BKP_node\BKP_node`.
 *    - Il écrit les documents dans les collections Firestore `snippets`,
 *      `categories`, `keywords` et `links` du projet `code-snippets-hub-67215`.
 *    - L'application Angular `firebase-snippets-hub` lit ensuite exactement ces
 *      collections et champs (`category`, `legacyId`, `title`, `description`,
 *      `link`, `keywords`, `createdAt`, `name`, `count`, `updatedAt`).
 * ============================================================================
 */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const mysql = require('mysql2/promise');
const admin = require('firebase-admin');

// Étape 1 : Définir les chemins vers la clé Firebase, les sauvegardes SQL et MariaDB
const DOSSIER_RACINE = path.resolve(__dirname, '..');
const CHEMIN_CLE_SERVICE =
  process.env.GOOGLE_APPLICATION_CREDENTIALS ||
  path.join(DOSSIER_RACINE, 'serviceAccountKey.json');
const DOSSIER_SAUVEGARDES = path.join(DOSSIER_RACINE, 'the_database_backup');
const EXECUTABLE_MARIADB = path.resolve(
  DOSSIER_RACINE,
  '..',
  'tools',
  'mariadb',
  'bin',
  'mariadbd.exe'
);
const FICHIER_INI_MARIADB = path.resolve(
  DOSSIER_RACINE,
  '..',
  'tools',
  'mariadb-data',
  'my.ini'
);

// Étape 2 : Paramètres de connexion au serveur MariaDB local
const CONFIG_MARIADB = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '123',
  connectTimeout: 8000,
};

// Étape 3 : Liste des 15 catégories héritées avec leur base, table et fichier .sql
const CATEGORIES_A_MIGRER = [
  { categorie: 'cpp', base: 'db_cpp', table: 'general_cpp', dump: 'bkpcpp_1.sql' },
  { categorie: 'css', base: 'db_css', table: 'general_css', dump: 'bkpcss_1.sql' },
  { categorie: 'html', base: 'db_html', table: 'general_html', dump: 'bkphtml_1.sql' },
  { categorie: 'java', base: 'db_java', table: 'general_java', dump: 'bkpjava_1.sql' },
  { categorie: 'javascript', base: 'db_javascript', table: 'general_javascript', dump: 'bkpjs_1.sql' },
  { categorie: 'php', base: 'db_php', table: 'general_php', dump: 'bkpphp_1.sql' },
  { categorie: 'python', base: 'db_python', table: 'general_python', dump: 'bkppython_1.sql' },
  { categorie: 'shell', base: 'db_shell', table: 'general_shell', dump: 'bkpshell_1.sql' },
  { categorie: 'sql', base: 'db_sql', table: 'general_sql', dump: 'bkpsql_1.sql' },
  { categorie: 'node', base: 'db_node', table: 'general_node', dump: 'bkp_node_1.sql' },
  { categorie: 'tryit', base: 'db_tryit', table: 'general_tryit', dump: 'bkp_tryit_1.sql' },
  { categorie: 'test', base: 'db_test', table: 'general_test', dump: 'bkp_test_1.sql' },
  { categorie: 'express', base: 'db_express', table: 'general_express', dump: 'bkp_express_1.sql' },
  { categorie: 'jquery', base: 'db_jquery', table: 'general_jquery', dump: 'bkp_jquery_1.sql' },
  { categorie: 'react', base: 'db_react', table: 'general_react', dump: 'bkp_react_1.sql' },
];

// Affiche le guide d'utilisation du script dans le terminal
function afficherAide() {
  console.log(`
Utilisation : node migrate.js [options]

Options disponibles :
  --help, -h             Affiche cette aide et quitte.
  --verify-only          Vérifie uniquement les compteurs actuels dans Firestore (aucune écriture).
  --dry-run              Lit les bases MariaDB sans rien envoyer dans Firestore.
  --categories=a,b,c     Migre uniquement les catégories choisies (ex: --categories=cpp,css,html,java).
  --skip-extras          Ignore la migration des collections keywords et links.
  --force-dump           Lit directement les fichiers .sql dans the_database_backup/.
  --batch                Utilise des WriteBatch classiques (450 docs) au lieu de BulkWriter.
`);
}

// Lit et vérifie les options passées en ligne de commande
function analyserArguments(listeArgs) {
  const options = {
    afficherAide: false,
    simulation: false,
    verificationSeule: false,
    forcerDumpSql: false,
    categoriesFiltrees: null,
    ignorerExtras: false,
    utiliserBatchClassique: false,
  };

  // Étape 1 : Parcourir chaque argument après "node migrate.js"
  for (const arg of listeArgs.slice(2)) {
    if (arg === '--help' || arg === '-h') {
      options.afficherAide = true;
    } else if (arg === '--dry-run') {
      options.simulation = true;
    } else if (arg === '--verify-only') {
      options.verificationSeule = true;
    } else if (arg === '--force-dump') {
      options.forcerDumpSql = true;
    } else if (arg === '--skip-extras') {
      options.ignorerExtras = true;
    } else if (arg === '--batch') {
      options.utiliserBatchClassique = true;
    } else if (arg.startsWith('--categories=')) {
      const texte = arg.slice('--categories='.length);
      options.categoriesFiltrees = texte
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter((s) => s.length > 0);
    }
  }

  return options;
}

// Convertit proprement n'importe quelle valeur SQL en chaîne de caractères
function convertirEnTexte(valeur) {
  if (valeur === null || valeur === undefined) {
    return '';
  }
  return String(valeur);
}

// Découpe une chaîne de mots-clés en tableau propre de mots en minuscules sans doublons
function decouperMotsCles(texteBrut) {
  const ensemble = new Set();
  if (!texteBrut || typeof texteBrut !== 'string') {
    return [];
  }

  const morceaux = texteBrut.split(/[\s,;]+/);
  for (const mot of morceaux) {
    const motPropre = mot.trim().toLowerCase();
    if (motPropre.length > 0) {
      ensemble.add(motPropre);
    }
  }
  return Array.from(ensemble);
}

// Convertit une date SQL en objet Timestamp Firestore valide
function convertirEnTimestamp(dateBrute) {
  if (!dateBrute) {
    return admin.firestore.Timestamp.now();
  }
  const dateObj = dateBrute instanceof Date ? dateBrute : new Date(dateBrute);
  if (Number.isNaN(dateObj.getTime()) || dateObj.getFullYear() < 1990) {
    return admin.firestore.Timestamp.now();
  }
  return admin.firestore.Timestamp.fromDate(dateObj);
}

// Met l'exécution en pause pendant un certain nombre de millisecondes
function attendreMs(ms) {
  return new Promise((resoudre) => setTimeout(resoudre, ms));
}

// Essaie de lancer le serveur MariaDB portable si celui-ci n'est pas encore démarré
async function tenterDemarrageMariaDb() {
  // Étape 1 : Vérifier que les fichiers du serveur portable existent
  if (!fs.existsSync(EXECUTABLE_MARIADB) || !fs.existsSync(FICHIER_INI_MARIADB)) {
    console.warn(`[MariaDB] Serveur portable introuvable : ${EXECUTABLE_MARIADB}`);
    return false;
  }

  // Étape 2 : Démarrer mariadbd.exe en arrière-plan
  console.log('[MariaDB] Tentative de démarrage du serveur MariaDB portable...');
  const processus = spawn(EXECUTABLE_MARIADB, [`--defaults-file=${FICHIER_INI_MARIADB}`], {
    detached: true,
    stdio: 'ignore',
    windowsHide: true,
  });
  processus.unref();

  // Étape 3 : Tester la connexion toutes les secondes (10 essais max)
  for (let essai = 1; essai <= 10; essai++) {
    await attendreMs(1000);
    try {
      const connexion = await mysql.createConnection(CONFIG_MARIADB);
      await connexion.ping();
      await connexion.end();
      console.log(`[MariaDB] Serveur démarré et prêt (essai ${essai}).`);
      return true;
    } catch {
      // On attend encore 1 seconde avant le prochain essai
    }
  }

  console.warn('[MariaDB] Délai dépassé : MariaDB ne répond pas.');
  return false;
}

// Ouvre une connexion vers MariaDB (et démarre le serveur si besoin)
async function connecterMariaDb() {
  try {
    const connexion = await mysql.createConnection(CONFIG_MARIADB);
    await connexion.ping();
    console.log('[MariaDB] Connecté sur 127.0.0.1:3306.');
    return connexion;
  } catch (erreur) {
    console.warn(`[MariaDB] Connexion initiale impossible (${erreur.code || erreur.message}).`);
    const demarre = await tenterDemarrageMariaDb();
    if (!demarre) {
      return null;
    }
    try {
      const connexion = await mysql.createConnection(CONFIG_MARIADB);
      await connexion.ping();
      return connexion;
    } catch (erreurSuite) {
      console.warn(`[MariaDB] Nouvelle tentative échouée (${erreurSuite.message}).`);
      return null;
    }
  }
}

// Lit les lignes d'une table directement depuis un fichier de sauvegarde .sql (secours)
function lireDumpSql(cheminSql, nomTable) {
  if (!fs.existsSync(cheminSql)) {
    return [];
  }
  const contenu = fs.readFileSync(cheminSql, 'utf8');

  // Étape 1 : Retrouver les noms de colonnes dans le CREATE TABLE
  const regexCreate = new RegExp(
    'CREATE TABLE `' + nomTable + '`\\s*\\(([\\s\\S]*?)\\)\\s*ENGINE=',
    'i'
  );
  const correspondance = contenu.match(regexCreate);
  const colonnes = [];
  if (correspondance) {
    for (const ligne of correspondance[1].split('\n')) {
      const colMatch = ligne.trim().match(/^`([^`]+)`/);
      if (colMatch) {
        colonnes.push(colMatch[1]);
      }
    }
  }

  // Étape 2 : Parcourir tous les blocs INSERT INTO `nomTable` VALUES (...)
  const prefixeInsert = `INSERT INTO \`${nomTable}\` VALUES `;
  const lignes = [];
  let indexLecture = 0;

  while (true) {
    const debut = contenu.indexOf(prefixeInsert, indexLecture);
    if (debut === -1) {
      break;
    }
    let pos = debut + prefixeInsert.length;

    while (pos < contenu.length) {
      while (
        pos < contenu.length &&
        (contenu[pos] === ' ' || contenu[pos] === ',' || contenu[pos] === '\r' || contenu[pos] === '\n')
      ) {
        pos++;
      }
      if (contenu[pos] === ';') {
        pos++;
        break;
      }
      if (contenu[pos] !== '(') {
        break;
      }
      pos++; // Passer '('

      const valeurs = [];
      while (pos < contenu.length) {
        while (pos < contenu.length && contenu[pos] === ' ') {
          pos++;
        }

        if (contenu[pos] === "'") {
          // Chaîne SQL entre guillemets simples avec échappements MySQL
          pos++;
          let texte = '';
          while (pos < contenu.length) {
            const car = contenu[pos];
            if (car === '\\') {
              const suivant = contenu[pos + 1];
              if (suivant === 'n') texte += '\n';
              else if (suivant === 'r') texte += '\r';
              else if (suivant === 't') texte += '\t';
              else if (suivant === '0') texte += '\0';
              else if (suivant === 'Z') texte += '\x1a';
              else texte += suivant || '';
              pos += 2;
            } else if (car === "'" && contenu[pos + 1] === "'") {
              texte += "'";
              pos += 2;
            } else if (car === "'") {
              pos++;
              break;
            } else {
              texte += car;
              pos++;
            }
          }
          valeurs.push(texte);
        } else {
          // Valeur non entourée de guillemets (NULL ou nombre)
          let jeton = '';
          while (pos < contenu.length && contenu[pos] !== ',' && contenu[pos] !== ')') {
            jeton += contenu[pos];
            pos++;
          }
          jeton = jeton.trim();
          if (jeton.toUpperCase() === 'NULL') {
            valeurs.push(null);
          } else if (/^-?\d+(\.\d+)?$/.test(jeton)) {
            valeurs.push(Number(jeton));
          } else {
            valeurs.push(jeton);
          }
        }

        while (pos < contenu.length && contenu[pos] === ' ') {
          pos++;
        }
        if (contenu[pos] === ',') {
          pos++;
        } else if (contenu[pos] === ')') {
          pos++;
          break;
        }
      }

      // Étape 3 : Construire l'objet ligne avec les noms de colonnes SQL
      const objetLigne = {};
      if (colonnes.length === valeurs.length) {
        for (let c = 0; c < colonnes.length; c++) {
          objetLigne[colonnes[c]] = valeurs[c];
        }
      } else {
        objetLigne.id = valeurs[0];
        objetLigne.keyword = valeurs[1];
        objetLigne.link = valeurs[2];
        objetLigne.title = valeurs[3];
        objetLigne.description = valeurs[4];
        objetLigne.reg_date = valeurs[5];
      }
      lignes.push(objetLigne);
    }

    indexLecture = pos;
  }

  return lignes;
}

// Initialise la connexion administrateur à Firebase Firestore
function initialiserFirestore() {
  if (!fs.existsSync(CHEMIN_CLE_SERVICE)) {
    throw new Error(`Clé de service introuvable : ${CHEMIN_CLE_SERVICE}`);
  }
  const cleService = JSON.parse(fs.readFileSync(CHEMIN_CLE_SERVICE, 'utf8'));
  if (admin.apps.length === 0) {
    admin.initializeApp({
      credential: admin.credential.cert(cleService),
    });
  }
  const bdd = admin.firestore();
  bdd.settings({ ignoreUndefinedProperties: true });
  return { bdd, idProjet: cleService.project_id };
}

// Envoie une liste de documents dans Firestore via BulkWriter (rapide et avec reprises)
async function ecrireAvecBulkWriter(bdd, documents) {
  let reussis = 0;
  let echecs = 0;
  let premiereErreur = null;

  const redacteur = bdd.bulkWriter();
  redacteur.onWriteError((erreur) => {
    // Réessayer jusqu'à 3 fois en cas d'indisponibilité temporaire
    if (erreur.failedAttempts < 3 && (erreur.code === 14 || erreur.code === 4 || erreur.code === 10)) {
      return true;
    }
    echecs++;
    if (!premiereErreur) {
      premiereErreur = erreur;
    }
    return false;
  });

  for (const docItem of documents) {
    redacteur
      .set(docItem.ref, docItem.donnees, { merge: false })
      .then(() => {
        reussis++;
      })
      .catch(() => {
        // L'erreur est déjà comptabilisée dans onWriteError
      });
  }

  await redacteur.close();
  return { reussis, echecs, premiereErreur };
}

// Envoie une liste de documents par paquets fixes de 450 opérations (<= 500 max Firestore)
async function ecrireParLots(bdd, documents, tailleLot = 450) {
  let reussis = 0;
  for (let i = 0; i < documents.length; i += tailleLot) {
    const paquet = documents.slice(i, i + tailleLot);
    const lot = bdd.batch();
    for (const docItem of paquet) {
      lot.set(docItem.ref, docItem.donnees, { merge: false });
    }
    await lot.commit();
    reussis += paquet.length;
  }
  return { reussis, echecs: 0, premiereErreur: null };
}

// Lit toutes les lignes d'une catégorie depuis MariaDB ou depuis son dump SQL
async function lireLignesCategorie(connexion, configCat, forcerDumpSql) {
  if (connexion && !forcerDumpSql) {
    const [lignes] = await connexion.query(
      `SELECT * FROM \`${configCat.base}\`.\`${configCat.table}\` ORDER BY id ASC`
    );
    return { lignes, source: 'mariadb' };
  }
  const cheminDump = path.join(DOSSIER_SAUVEGARDES, configCat.dump);
  const lignes = lireDumpSql(cheminDump, configCat.table);
  return { lignes, source: `dump:${configCat.dump}` };
}

// Récupère les mots-clés (`general_keywords`) et liens (`links` / `search`) sans doublons
async function lireExtras(connexion, listeCategories, forcerDumpSql) {
  const carteMotsCles = new Map();
  const carteLiens = new Map();

  for (const configCat of listeCategories) {
    let lignesMotsCles = [];

    if (connexion && !forcerDumpSql) {
      try {
        const [tables] = await connexion.query(
          `SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = ? AND TABLE_NAME IN ('general_keywords', 'links', 'search')`,
          [configCat.base]
        );
        const nomsTables = new Set(tables.map((t) => t.TABLE_NAME));

        if (nomsTables.has('general_keywords')) {
          const [lignes] = await connexion.query(`SELECT * FROM \`${configCat.base}\`.general_keywords`);
          lignesMotsCles = lignes;
        }

        if (nomsTables.has('links')) {
          const [lignes] = await connexion.query(`SELECT * FROM \`${configCat.base}\`.links`);
          for (const ligne of lignes) {
            const url = convertirEnTexte(ligne.link || ligne.url).trim();
            if (!url) continue;
            const cle = `${url}::${convertirEnTexte(ligne.title).trim()}`;
            if (!carteLiens.has(cle)) {
              carteLiens.set(cle, {
                title: convertirEnTexte(ligne.title).trim() || url,
                url,
                description: convertirEnTexte(ligne.description).trim(),
                category: configCat.categorie,
                createdAt: convertirEnTimestamp(ligne.reg_date),
              });
            }
          }
        }

        if (nomsTables.has('search')) {
          const [lignes] = await connexion.query(
            `SELECT title, description, link, reg_date FROM \`${configCat.base}\`.search WHERE link IS NOT NULL AND TRIM(link) <> ''`
          );
          for (const ligne of lignes) {
            const url = convertirEnTexte(ligne.link).trim();
            if (!url) continue;
            if (!carteLiens.has(url)) {
              carteLiens.set(url, {
                title: convertirEnTexte(ligne.title).trim() || url,
                url,
                description: convertirEnTexte(ligne.description).trim(),
                category: 'general',
                createdAt: convertirEnTimestamp(ligne.reg_date),
              });
            }
          }
        }
      } catch (err) {
        console.warn(`[Extras] Erreur lecture dans ${configCat.base} : ${err.message}`);
      }
    } else {
      const cheminDump = path.join(DOSSIER_SAUVEGARDES, configCat.dump);
      lignesMotsCles = lireDumpSql(cheminDump, 'general_keywords');
    }

    for (const ligne of lignesMotsCles) {
      const mot = convertirEnTexte(ligne.keyword).trim();
      const titre = convertirEnTexte(ligne.title).trim();
      const lien = convertirEnTexte(ligne.link).trim();
      const description = convertirEnTexte(ligne.description).trim();
      if (!mot && !titre && !lien) continue;

      const cleUnique = `${mot.toLowerCase()}|${titre.toLowerCase()}|${lien.toLowerCase()}`;
      if (!carteMotsCles.has(cleUnique)) {
        carteMotsCles.set(cleUnique, {
          keyword: mot,
          title: titre,
          link: lien,
          description,
          createdAt: convertirEnTimestamp(ligne.reg_date),
        });
      }

      if (lien && !carteLiens.has(lien)) {
        carteLiens.set(lien, {
          title: titre || mot || lien,
          url: lien,
          description,
          category: 'keywords',
          createdAt: convertirEnTimestamp(ligne.reg_date),
        });
      }
    }
  }

  return {
    motsCles: Array.from(carteMotsCles.values()),
    liens: Array.from(carteLiens.values()),
  };
}

// Vérifie et affiche les compteurs actuels dans Cloud Firestore (sans écrire)
async function verifierCompteursFirestore(bdd) {
  console.log('\n--- Vérification des collections Firestore ---');
  const snapCategories = await bdd.collection('categories').orderBy('name').get();
  let sommeCategories = 0;
  console.log(`Documents dans categories : ${snapCategories.size}`);

  for (const docSnap of snapCategories.docs) {
    const donnees = docSnap.data();
    sommeCategories += Number(donnees.count || 0);
    console.log(`  - ${docSnap.id.padEnd(12)} count=${donnees.count}`);
  }

  const totalSnippets = await bdd.collection('snippets').count().get();
  const totalMotsCles = await bdd.collection('keywords').count().get();
  const totalLiens = await bdd.collection('links').count().get();

  console.log(
    `Total snippets (agrégation count()) : ${totalSnippets.data().count} (somme categories : ${sommeCategories})`
  );
  console.log(`Total keywords : ${totalMotsCles.data().count}`);
  console.log(`Total links : ${totalLiens.data().count}`);
}

// Migre une catégorie complète vers `snippets` puis met à jour le compteur dans `categories`
async function migrerUneCategorie(bdd, connexion, configCat, index, total, options) {
  const etiquette = `[${String(index + 1).padStart(2, '0')}/${total}] ${configCat.categorie}`;
  const { lignes, source } = await lireLignesCategorie(connexion, configCat, options.forcerDumpSql);
  console.log(`\n${etiquette} <- ${lignes.length} lignes (${source})`);

  if (options.simulation) {
    return { ecrits: lignes.length, echecs: 0 };
  }

  // Étape 1 : Transformer chaque ligne SQL au format exact attendu par l'application Angular
  const documents = lignes.map((ligne, indiceLigne) => {
    const idHerite = Number(ligne.id) || indiceLigne + 1;
    const idDocument = `${configCat.categorie}_${idHerite}`;

    return {
      ref: bdd.collection('snippets').doc(idDocument),
      donnees: {
        category: configCat.categorie,
        legacyId: idHerite,
        title: convertirEnTexte(ligne.title).trim(),
        description: convertirEnTexte(ligne.description),
        link: convertirEnTexte(ligne.link).trim(),
        keywords: decouperMotsCles(ligne.keyword),
        createdAt: convertirEnTimestamp(ligne.reg_date),
      },
    };
  });

  // Étape 2 : Envoyer par tranches de 2000 documents pour suivre la progression
  const tailleTranche = 2000;
  let ecritsCategorie = 0;
  let echecsCategorie = 0;

  for (let debut = 0; debut < documents.length; debut += tailleTranche) {
    const tranche = documents.slice(debut, debut + tailleTranche);
    let resultat;
    if (options.utiliserBatchClassique) {
      resultat = await ecrireParLots(bdd, tranche, 450);
    } else {
      resultat = await ecrireAvecBulkWriter(bdd, tranche);
    }

    ecritsCategorie += resultat.reussis;
    echecsCategorie += resultat.echecs;

    const progression = Math.min(debut + tranche.length, documents.length);
    process.stdout.write(`\r  Envoyés ${progression}/${documents.length} documents...`);

    if (resultat.premiereErreur) {
      console.error(`\n  [ERREUR] Écriture échouée : ${resultat.premiereErreur.message}`);
      throw resultat.premiereErreur;
    }
  }
  process.stdout.write('\n');

  // Étape 3 : Enregistrer le compteur dans la collection `categories` (1 lecture côté UI)
  await bdd.collection('categories').doc(configCat.categorie).set({
    name: configCat.categorie,
    count: lignes.length,
    updatedAt: admin.firestore.Timestamp.now(),
  });

  console.log(`  [OK] ${configCat.categorie} : ${ecritsCategorie} snippets + résumé enregistré.`);
  return { ecrits: ecritsCategorie, echecs: echecsCategorie };
}

// Point d'entrée principal du script de migration
async function executerMigration() {
  const options = analyserArguments(process.argv);
  if (options.afficherAide) {
    afficherAide();
    return;
  }

  const heureDebut = Date.now();
  console.log('===================================================================');
  console.log(' Migration MariaDB -> Cloud Firestore');
  console.log('===================================================================');

  // Étape 1 : Connexion à Firebase Admin SDK
  const { bdd, idProjet } = initialiserFirestore();
  console.log(`[Firestore] Initialisé pour le projet : ${idProjet}`);

  if (options.verificationSeule) {
    await verifierCompteursFirestore(bdd);
    return;
  }

  // Étape 2 : Filtrer les catégories à traiter si --categories=... est précisé
  let categoriesCibles = CATEGORIES_A_MIGRER;
  if (options.categoriesFiltrees) {
    categoriesCibles = CATEGORIES_A_MIGRER.filter((c) =>
      options.categoriesFiltrees.includes(c.categorie)
    );
  }
  if (categoriesCibles.length === 0) {
    throw new Error('Aucune catégorie valide sélectionnée.');
  }

  // Étape 3 : Connexion à MariaDB (ou bascule vers les dumps .sql)
  const connexion = options.forcerDumpSql ? null : await connecterMariaDb();
  if (!connexion && !options.forcerDumpSql) {
    console.log('[Secours] Lecture des fichiers .sql dans the_database_backup/...');
  }

  let totalSnippetsTraites = 0;
  let totalEchecs = 0;

  try {
    // Étape 4 : Migrer chaque catégorie l'une après l'autre
    for (let i = 0; i < categoriesCibles.length; i++) {
      const bilan = await migrerUneCategorie(
        bdd,
        connexion,
        categoriesCibles[i],
        i,
        categoriesCibles.length,
        options
      );
      totalSnippetsTraites += bilan.ecrits;
      totalEchecs += bilan.echecs;
    }

    // Étape 5 : Migrer les mots-clés et liens partagés sauf si --skip-extras est actif
    if (!options.ignorerExtras) {
      const { motsCles, liens } = await lireExtras(connexion, categoriesCibles, options.forcerDumpSql);
      console.log(`\n[Extras] ${motsCles.length} mots-clés uniques et ${liens.length} liens trouvés.`);

      if (!options.simulation) {
        if (motsCles.length > 0) {
          const docsMotsCles = motsCles.map((mot, i) => ({
            ref: bdd.collection('keywords').doc(`kw_${i + 1}`),
            donnees: mot,
          }));
          const resMots = await ecrireParLots(bdd, docsMotsCles, 450);
          console.log(`  [OK] ${resMots.reussis} mots-clés migrés.`);
        }
        if (liens.length > 0) {
          const docsLiens = liens.map((lien, i) => ({
            ref: bdd.collection('links').doc(`link_${i + 1}`),
            donnees: lien,
          }));
          const resLiens = await ecrireParLots(bdd, docsLiens, 450);
          console.log(`  [OK] ${resLiens.reussis} liens migrés.`);
        }
      }
    }

    const dureeSecondes = ((Date.now() - heureDebut) / 1000).toFixed(1);
    console.log('\n===================================================================');
    console.log(` Migration ${options.simulation ? '(SIMULATION) ' : ''}terminée en ${dureeSecondes}s`);
    console.log(` Total snippets traités : ${totalSnippetsTraites} | Échecs : ${totalEchecs}`);
    console.log('===================================================================');

    if (!options.simulation) {
      await verifierCompteursFirestore(bdd);
    }
  } finally {
    if (connexion) {
      await connexion.end();
    }
  }
}

executerMigration().catch((erreur) => {
  console.error('\n[ERREUR FATALE]', erreur && erreur.message ? erreur.message : erreur);
  process.exit(1);
});
