#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const mysql = require('mysql2/promise');
const admin = require('firebase-admin');

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------
const ROOT_DIR = path.resolve(__dirname, '..');
const SERVICE_ACCOUNT_PATH =
  process.env.GOOGLE_APPLICATION_CREDENTIALS ||
  path.join(ROOT_DIR, 'serviceAccountKey.json');
const BACKUP_DIR = path.join(ROOT_DIR, 'the_database_backup');
const MARIADB_EXE = path.resolve(ROOT_DIR, '..', 'tools', 'mariadb', 'bin', 'mariadbd.exe');
const MARIADB_INI = path.resolve(ROOT_DIR, '..', 'tools', 'mariadb-data', 'my.ini');

const DB_CONFIG = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '123',
  connectTimeout: 8000,
};

const CATEGORIES = [
  { category: 'cpp', database: 'db_cpp', table: 'general_cpp', dump: 'bkpcpp_1.sql' },
  { category: 'css', database: 'db_css', table: 'general_css', dump: 'bkpcss_1.sql' },
  { category: 'html', database: 'db_html', table: 'general_html', dump: 'bkphtml_1.sql' },
  { category: 'java', database: 'db_java', table: 'general_java', dump: 'bkpjava_1.sql' },
  { category: 'javascript', database: 'db_javascript', table: 'general_javascript', dump: 'bkpjs_1.sql' },
  { category: 'php', database: 'db_php', table: 'general_php', dump: 'bkpphp_1.sql' },
  { category: 'python', database: 'db_python', table: 'general_python', dump: 'bkppython_1.sql' },
  { category: 'shell', database: 'db_shell', table: 'general_shell', dump: 'bkpshell_1.sql' },
  { category: 'sql', database: 'db_sql', table: 'general_sql', dump: 'bkpsql_1.sql' },
  { category: 'node', database: 'db_node', table: 'general_node', dump: 'bkp_node_1.sql' },
  { category: 'tryit', database: 'db_tryit', table: 'general_tryit', dump: 'bkp_tryit_1.sql' },
  { category: 'test', database: 'db_test', table: 'general_test', dump: 'bkp_test_1.sql' },
  { category: 'express', database: 'db_express', table: 'general_express', dump: 'bkp_express_1.sql' },
  { category: 'jquery', database: 'db_jquery', table: 'general_jquery', dump: 'bkp_jquery_1.sql' },
  { category: 'react', database: 'db_react', table: 'general_react', dump: 'bkp_react_1.sql' },
];

// ---------------------------------------------------------------------------
// CLI Arguments
// ---------------------------------------------------------------------------
function parseArgs(argv) {
  const opts = {
    dryRun: false,
    verifyOnly: false,
    forceDump: false,
    categories: null,
    skipExtras: false,
    useBatch: false,
  };
  for (const arg of argv.slice(2)) {
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--verify-only') opts.verifyOnly = true;
    else if (arg === '--force-dump') opts.forceDump = true;
    else if (arg === '--skip-extras') opts.skipExtras = true;
    else if (arg === '--batch') opts.useBatch = true;
    else if (arg.startsWith('--categories=')) {
      opts.categories = arg
        .slice('--categories='.length)
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);
    }
  }
  return opts;
}

// ---------------------------------------------------------------------------
// Helpers: Normalization & Date Parsing
// ---------------------------------------------------------------------------
function toStringSafe(val) {
  if (val === null || val === undefined) return '';
  return String(val);
}

function parseKeywords(rawKeyword, category) {
  const result = new Set();
  if (rawKeyword && typeof rawKeyword === 'string') {
    for (const part of rawKeyword.split(/[\s,;]+/)) {
      const cleaned = part.trim().toLowerCase();
      if (cleaned) result.add(cleaned);
    }
  }
  if (result.size === 0 && category) {
    // Keep empty array if no explicit keyword, or include nothing extra
    // per schema { category, legacyId, title, description, link, keywords: string[], createdAt }
  }
  return Array.from(result);
}

function parseTimestamp(rawDate) {
  if (!rawDate) return admin.firestore.Timestamp.now();
  const d = rawDate instanceof Date ? rawDate : new Date(rawDate);
  if (Number.isNaN(d.getTime()) || d.getFullYear() < 1990) {
    return admin.firestore.Timestamp.now();
  }
  return admin.firestore.Timestamp.fromDate(d);
}

// ---------------------------------------------------------------------------
// MariaDB Connection + Auto-Start + SQL Dump Fallback
// ---------------------------------------------------------------------------
async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function tryStartMariaDb() {
  if (!fs.existsSync(MARIADB_EXE) || !fs.existsSync(MARIADB_INI)) {
    console.warn(`[MariaDB] Portable server not found at ${MARIADB_EXE}`);
    return false;
  }
  console.log('[MariaDB] Attempting to start portable MariaDB server...');
  const child = spawn(MARIADB_EXE, [`--defaults-file=${MARIADB_INI}`], {
    detached: true,
    stdio: 'ignore',
    windowsHide: true,
  });
  child.unref();

  for (let attempt = 1; attempt <= 10; attempt++) {
    await sleep(1000);
    try {
      const conn = await mysql.createConnection(DB_CONFIG);
      await conn.ping();
      await conn.end();
      console.log(`[MariaDB] Server started and responding (attempt ${attempt}).`);
      return true;
    } catch {
      // Wait and retry
    }
  }
  console.warn('[MariaDB] Timed out waiting for MariaDB to start.');
  return false;
}

async function connectMariaDb() {
  try {
    const conn = await mysql.createConnection(DB_CONFIG);
    await conn.ping();
    console.log('[MariaDB] Connected to 127.0.0.1:3306.');
    return conn;
  } catch (err) {
    console.warn(`[MariaDB] Initial connection failed (${err.code || err.message}).`);
    const started = await tryStartMariaDb();
    if (!started) return null;
    try {
      const conn = await mysql.createConnection(DB_CONFIG);
      await conn.ping();
      return conn;
    } catch (retryErr) {
      console.warn(`[MariaDB] Retry connection failed (${retryErr.message}).`);
      return null;
    }
  }
}

/**
 * Fallback mysqldump INSERT parser for `the_database_backup/*.sql`
 */
function parseSqlValuesFromDump(sqlPath, targetTable) {
  if (!fs.existsSync(sqlPath)) return [];
  const content = fs.readFileSync(sqlPath, 'utf8');

  // Extract column order from CREATE TABLE if present
  const createRegex = new RegExp(
    'CREATE TABLE `' + targetTable + '`\\s*\\(([\\s\\S]*?)\\)\\s*ENGINE=',
    'i'
  );
  const createMatch = content.match(createRegex);
  let columns = [];
  if (createMatch) {
    for (const line of createMatch[1].split('\n')) {
      const colMatch = line.trim().match(/^`([^`]+)`/);
      if (colMatch) columns.push(colMatch[1]);
    }
  }

  const insertPrefix = `INSERT INTO \`${targetTable}\` VALUES `;
  const rows = [];

  let idx = 0;
  while (true) {
    const start = content.indexOf(insertPrefix, idx);
    if (start === -1) break;
    let i = start + insertPrefix.length;

    while (i < content.length) {
      // Skip whitespace/commas between tuples
      while (i < content.length && (content[i] === ' ' || content[i] === ',' || content[i] === '\r' || content[i] === '\n')) {
        i++;
      }
      if (content[i] === ';') {
        i++;
        break;
      }
      if (content[i] !== '(') break;
      i++; // skip '('

      const values = [];
      while (i < content.length) {
        while (i < content.length && content[i] === ' ') i++;
        if (content[i] === '\'') {
          // Quoted string with MySQL backslash escapes
          i++;
          let str = '';
          while (i < content.length) {
            const ch = content[i];
            if (ch === '\\') {
              const next = content[i + 1];
              if (next === 'n') str += '\n';
              else if (next === 'r') str += '\r';
              else if (next === 't') str += '\t';
              else if (next === '0') str += '\0';
              else if (next === 'Z') str += '\x1a';
              else str += next || '';
              i += 2;
            } else if (ch === '\'' && content[i + 1] === '\'') {
              str += '\'';
              i += 2;
            } else if (ch === '\'') {
              i++;
              break;
            } else {
              str += ch;
              i++;
            }
          }
          values.push(str);
        } else {
          // Unquoted token (NULL or number)
          let tok = '';
          while (i < content.length && content[i] !== ',' && content[i] !== ')') {
            tok += content[i];
            i++;
          }
          tok = tok.trim();
          if (tok.toUpperCase() === 'NULL') values.push(null);
          else if (/^-?\d+(\.\d+)?$/.test(tok)) values.push(Number(tok));
          else values.push(tok);
        }

        while (i < content.length && content[i] === ' ') i++;
        if (content[i] === ',') {
          i++;
        } else if (content[i] === ')') {
          i++;
          break;
        }
      }

      const rowObj = {};
      if (columns.length === values.length) {
        for (let c = 0; c < columns.length; c++) {
          rowObj[columns[c]] = values[c];
        }
      } else {
        // Positional fallback
        rowObj.id = values[0];
        rowObj.keyword = values[1];
        rowObj.link = values[2];
        rowObj.title = values[3];
        rowObj.description = values[4];
        rowObj.reg_date = values[5];
      }
      rows.push(rowObj);
    }
    idx = i;
  }

  return rows;
}

// ---------------------------------------------------------------------------
// Firestore Initialization & Batched Writer
// ---------------------------------------------------------------------------
function initFirestore() {
  if (!fs.existsSync(SERVICE_ACCOUNT_PATH)) {
    throw new Error(`serviceAccountKey.json not found at: ${SERVICE_ACCOUNT_PATH}`);
  }
  const serviceAccount = JSON.parse(fs.readFileSync(SERVICE_ACCOUNT_PATH, 'utf8'));
  if (admin.apps.length === 0) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  }
  const db = admin.firestore();
  db.settings({ ignoreUndefinedProperties: true });
  return { db, projectId: serviceAccount.project_id };
}

/**
 * Reliable batch writer (max 500 ops/batch) or BulkWriter wrapper.
 */
async function writeDocsWithBulkWriter(db, items) {
  let succeeded = 0;
  let failed = 0;
  let firstError = null;

  const bulkWriter = db.bulkWriter();
  bulkWriter.onWriteError((error) => {
    // Retry transient unavailable/deadline errors up to 3 times; do not retry quota/permission errors
    if (error.failedAttempts < 3 && (error.code === 14 || error.code === 4 || error.code === 10)) {
      return true;
    }
    failed++;
    if (!firstError) firstError = error;
    return false;
  });

  for (const item of items) {
    bulkWriter
      .set(item.ref, item.data, { merge: false })
      .then(() => {
        succeeded++;
      })
      .catch(() => {
        // Handled in onWriteError
      });
  }

  await bulkWriter.close();
  return { succeeded, failed, firstError };
}

async function writeDocsWithBatches(db, items, batchSize = 450) {
  let succeeded = 0;
  for (let i = 0; i < items.length; i += batchSize) {
    const chunk = items.slice(i, i + batchSize);
    const batch = db.batch();
    for (const item of chunk) {
      batch.set(item.ref, item.data, { merge: false });
    }
    await batch.commit();
    succeeded += chunk.length;
  }
  return { succeeded, failed: 0, firstError: null };
}

// ---------------------------------------------------------------------------
// Migration Logic
// ---------------------------------------------------------------------------
async function fetchCategoryRows(conn, spec, forceDump) {
  if (conn && !forceDump) {
    const [rows] = await conn.query(`SELECT * FROM \`${spec.database}\`.\`${spec.table}\` ORDER BY id ASC`);
    return { rows, source: 'mariadb' };
  }
  const dumpPath = path.join(BACKUP_DIR, spec.dump);
  const rows = parseSqlValuesFromDump(dumpPath, spec.table);
  return { rows, source: `dump:${spec.dump}` };
}

async function fetchExtras(conn, categories, forceDump) {
  const keywordMap = new Map();
  const linkMap = new Map();

  for (const spec of categories) {
    // 1) general_keywords
    let kwRows = [];
    if (conn && !forceDump) {
      try {
        const [tables] = await conn.query(
          `SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = ? AND TABLE_NAME IN ('general_keywords', 'links', 'search')`,
          [spec.database]
        );
        const tableNames = new Set(tables.map((t) => t.TABLE_NAME));
        if (tableNames.has('general_keywords')) {
          const [rows] = await conn.query(`SELECT * FROM \`${spec.database}\`.general_keywords`);
          kwRows = rows;
        }
        if (tableNames.has('links')) {
          const [rows] = await conn.query(`SELECT * FROM \`${spec.database}\`.links`);
          for (const r of rows) {
            const url = toStringSafe(r.link || r.url).trim();
            if (!url) continue;
            const key = `${url}::${toStringSafe(r.title).trim()}`;
            if (!linkMap.has(key)) {
              linkMap.set(key, {
                title: toStringSafe(r.title).trim() || url,
                url,
                description: toStringSafe(r.description).trim(),
                category: spec.category,
                createdAt: parseTimestamp(r.reg_date),
              });
            }
          }
        }
        if (tableNames.has('search')) {
          const [rows] = await conn.query(
            `SELECT title, description, link, reg_date FROM \`${spec.database}\`.search WHERE link IS NOT NULL AND TRIM(link) <> ''`
          );
          for (const r of rows) {
            const url = toStringSafe(r.link).trim();
            if (!url) continue;
            const key = url;
            if (!linkMap.has(key)) {
              linkMap.set(key, {
                title: toStringSafe(r.title).trim() || url,
                url,
                description: toStringSafe(r.description).trim(),
                category: 'general',
                createdAt: parseTimestamp(r.reg_date),
              });
            }
          }
        }
      } catch (err) {
        console.warn(`[Extras] Failed reading extras from ${spec.database}: ${err.message}`);
      }
    } else {
      const dumpPath = path.join(BACKUP_DIR, spec.dump);
      kwRows = parseSqlValuesFromDump(dumpPath, 'general_keywords');
    }

    for (const r of kwRows) {
      const kw = toStringSafe(r.keyword).trim();
      const title = toStringSafe(r.title).trim();
      const link = toStringSafe(r.link).trim();
      const description = toStringSafe(r.description).trim();
      if (!kw && !title && !link) continue;
      const dedupeKey = `${kw.toLowerCase()}|${title.toLowerCase()}|${link.toLowerCase()}`;
      if (!keywordMap.has(dedupeKey)) {
        keywordMap.set(dedupeKey, {
          keyword: kw,
          title,
          link,
          description,
          createdAt: parseTimestamp(r.reg_date),
        });
      }
      if (link) {
        if (!linkMap.has(link)) {
          linkMap.set(link, {
            title: title || kw || link,
            url: link,
            description,
            category: 'keywords',
            createdAt: parseTimestamp(r.reg_date),
          });
        }
      }
    }
  }

  return {
    keywords: Array.from(keywordMap.values()),
    links: Array.from(linkMap.values()),
  };
}

async function verifyFirestoreCounts(db) {
  console.log('\n--- Verifying Firestore Collections ---');
  const catSnap = await db.collection('categories').orderBy('name').get();
  let catSum = 0;
  console.log(`categories docs: ${catSnap.size}`);
  for (const doc of catSnap.docs) {
    const d = doc.data();
    catSum += Number(d.count || 0);
    console.log(`  - ${doc.id.padEnd(12)} count=${d.count}`);
  }
  const agg = await db.collection('snippets').count().get();
  const kwAgg = await db.collection('keywords').count().get();
  const lnkAgg = await db.collection('links').count().get();
  console.log(`Total snippets (count() aggregation): ${agg.data().count} (sum of categories: ${catSum})`);
  console.log(`Total keywords: ${kwAgg.data().count}`);
  console.log(`Total links: ${lnkAgg.data().count}`);
}

async function main() {
  const opts = parseArgs(process.argv);
  const startTime = Date.now();

  console.log('===================================================================');
  console.log(' Legacy MariaDB -> Cloud Firestore Migration');
  console.log('===================================================================');

  const { db, projectId } = initFirestore();
  console.log(`[Firestore] Initialized for project: ${projectId}`);

  if (opts.verifyOnly) {
    await verifyFirestoreCounts(db);
    return;
  }

  const targetCategories = opts.categories
    ? CATEGORIES.filter((c) => opts.categories.includes(c.category))
    : CATEGORIES;

  if (targetCategories.length === 0) {
    throw new Error('No matching categories specified.');
  }

  const conn = opts.forceDump ? null : await connectMariaDb();
  if (!conn && !opts.forceDump) {
    console.log('[Fallback] Using SQL dump files in the_database_backup/...');
  }

  let totalSnippets = 0;
  let totalFailed = 0;

  try {
    for (let idx = 0; idx < targetCategories.length; idx++) {
      const spec = targetCategories[idx];
      const prefix = `[${String(idx + 1).padStart(2, '0')}/${targetCategories.length}] ${spec.category}`;
      const { rows, source } = await fetchCategoryRows(conn, spec, opts.forceDump);
      console.log(`\n${prefix} <- ${rows.length} rows (${source})`);

      if (opts.dryRun) {
        totalSnippets += rows.length;
        continue;
      }

      const docs = rows.map((row, rowIdx) => {
        const legacyId = Number(row.id) || rowIdx + 1;
        const docId = `${spec.category}_${legacyId}`;
        return {
          ref: db.collection('snippets').doc(docId),
          data: {
            category: spec.category,
            legacyId,
            title: toStringSafe(row.title).trim(),
            description: toStringSafe(row.description),
            link: toStringSafe(row.link).trim(),
            keywords: parseKeywords(row.keyword, spec.category),
            createdAt: parseTimestamp(row.reg_date),
          },
        };
      });

      const chunkSize = 2000;
      let catWritten = 0;
      for (let offset = 0; offset < docs.length; offset += chunkSize) {
        const slice = docs.slice(offset, offset + chunkSize);
        const res = opts.useBatch
          ? await writeDocsWithBatches(db, slice, 450)
          : await writeDocsWithBulkWriter(db, slice);

        catWritten += res.succeeded;
        totalFailed += res.failed;
        process.stdout.write(
          `\r  Uploaded ${Math.min(offset + slice.length, docs.length)}/${docs.length} docs...`
        );

        if (res.firstError) {
          console.error(`\n  [ERROR] Write error encountered: ${res.firstError.message}`);
          throw res.firstError;
        }
      }
      process.stdout.write('\n');

      // Update category summary document
      await db.collection('categories').doc(spec.category).set({
        name: spec.category,
        count: rows.length,
        updatedAt: admin.firestore.Timestamp.now(),
      });

      totalSnippets += catWritten;
      console.log(`  [OK] ${spec.category}: ${catWritten} snippets + category summary saved.`);
    }

    if (!opts.skipExtras) {
      const { keywords, links } = await fetchExtras(conn, targetCategories, opts.forceDump);
      console.log(`\n[Extras] Found ${keywords.length} unique keywords and ${links.length} unique links.`);

      if (!opts.dryRun) {
        if (keywords.length > 0) {
          const kwDocs = keywords.map((kw, i) => ({
            ref: db.collection('keywords').doc(`kw_${i + 1}`),
            data: kw,
          }));
          const res = await writeDocsWithBatches(db, kwDocs, 450);
          console.log(`  [OK] Migrated ${res.succeeded} keywords.`);
        }
        if (links.length > 0) {
          const lnkDocs = links.map((lnk, i) => ({
            ref: db.collection('links').doc(`link_${i + 1}`),
            data: lnk,
          }));
          const res = await writeDocsWithBatches(db, lnkDocs, 450);
          console.log(`  [OK] Migrated ${res.succeeded} links.`);
        }
      }
    }

    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    console.log('\n===================================================================');
    console.log(` Migration ${opts.dryRun ? '(DRY RUN) ' : ''}complete in ${elapsed}s`);
    console.log(` Total snippets processed: ${totalSnippets} | Failed: ${totalFailed}`);
    console.log('===================================================================');

    if (!opts.dryRun) {
      await verifyFirestoreCounts(db);
    }
  } finally {
    if (conn) {
      await conn.end();
    }
  }
}

main().catch((err) => {
  console.error('\n[FATAL]', err && err.message ? err.message : err);
  process.exit(1);
});
