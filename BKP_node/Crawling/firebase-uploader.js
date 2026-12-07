'use strict';

const fs = require('fs');
const path = require('path');

/**
 * Resolve firebase-admin from local node_modules or migration-to-firebase/node_modules.
 */
function loadFirebaseAdmin() {
  try {
    return require('firebase-admin');
  } catch {
    const fallbackPath = path.resolve(
      __dirname,
      '../migration-to-firebase/node_modules/firebase-admin'
    );
    return require(fallbackPath);
  }
}

const admin = loadFirebaseAdmin();

const SERVICE_ACCOUNT_PATH =
  process.env.GOOGLE_APPLICATION_CREDENTIALS ||
  path.resolve(__dirname, '../serviceAccountKey.json');

let firestoreInstance = null;

/**
 * Initialize and return the singleton Firestore instance.
 */
function getDb() {
  if (firestoreInstance) return firestoreInstance;

  if (admin.apps.length === 0) {
    if (!fs.existsSync(SERVICE_ACCOUNT_PATH)) {
      throw new Error(
        `Missing serviceAccountKey.json at ${SERVICE_ACCOUNT_PATH}. Set GOOGLE_APPLICATION_CREDENTIALS or place the key at E:\\BKP_node\\BKP_node\\serviceAccountKey.json.`
      );
    }
    const serviceAccount = JSON.parse(fs.readFileSync(SERVICE_ACCOUNT_PATH, 'utf8'));
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  }

  firestoreInstance = admin.firestore();
  firestoreInstance.settings({ ignoreUndefinedProperties: true });
  return firestoreInstance;
}

/**
 * Normalize keywords input into a deduplicated lowercase string[].
 * @param {string|string[]|undefined|null} keywords
 * @returns {string[]}
 */
function normalizeKeywords(keywords) {
  if (!keywords) return [];
  const rawList = Array.isArray(keywords)
    ? keywords
    : String(keywords).split(/[\s,;]+/);
  return Array.from(
    new Set(rawList.map((k) => String(k).trim().toLowerCase()).filter(Boolean))
  );
}

/**
 * Push a single newly scraped snippet into Firestore `snippets`
 * and atomically increment `categories/<category>.count`.
 *
 * @param {Object} input
 * @param {string} input.category - e.g. 'javascript', 'python', 'php', 'sql'
 * @param {string} input.title
 * @param {string} input.description
 * @param {string} [input.link]
 * @param {string|string[]} [input.keywords]
 * @param {number} [input.legacyId]
 * @returns {Promise<{ id: string, category: string }>}
 */
async function uploadSnippet(input) {
  const db = getDb();
  const category = String(input.category || 'general').trim().toLowerCase();
  const title = String(input.title || '').trim();
  const description = String(input.description || '');
  const link = String(input.link || '').trim();
  const keywords = normalizeKeywords(input.keywords);

  if (!title && !description) {
    throw new Error('Cannot upload empty snippet: title or description is required.');
  }

  const now = admin.firestore.Timestamp.now();
  const docRef = input.legacyId
    ? db.collection('snippets').doc(`${category}_${Number(input.legacyId)}`)
    : db.collection('snippets').doc();

  const payload = {
    category,
    legacyId: Number(input.legacyId) || 0,
    title,
    description,
    link,
    keywords,
    createdAt: now,
  };

  await db.runTransaction(async (tx) => {
    const existing = await tx.get(docRef);
    tx.set(docRef, payload);

    const catRef = db.collection('categories').doc(category);
    if (!existing.exists) {
      tx.set(
        catRef,
        {
          name: category,
          count: admin.firestore.FieldValue.increment(1),
          updatedAt: now,
        },
        { merge: true }
      );
    } else {
      tx.set(catRef, { name: category, updatedAt: now }, { merge: true });
    }
  });

  return { id: docRef.id, category };
}

/**
 * Push multiple newly scraped snippets in batches (max 450 ops/batch)
 * and atomically increment `categories/<category>.count`.
 *
 * @param {string} category
 * @param {Array<{ title: string, description: string, link?: string, keywords?: string|string[], legacyId?: number }>} snippets
 * @returns {Promise<{ uploaded: number, category: string }>}
 */
async function uploadSnippetsBatch(category, snippets) {
  const db = getDb();
  const normalizedCategory = String(category || 'general').trim().toLowerCase();
  const validSnippets = (snippets || []).filter(
    (s) => s && (String(s.title || '').trim() || String(s.description || '').trim())
  );

  if (validSnippets.length === 0) {
    return { uploaded: 0, category: normalizedCategory };
  }

  const now = admin.firestore.Timestamp.now();
  const batchSize = 450;
  let uploaded = 0;

  for (let i = 0; i < validSnippets.length; i += batchSize) {
    const slice = validSnippets.slice(i, i + batchSize);
    const batch = db.batch();

    for (const item of slice) {
      const docRef = item.legacyId
        ? db.collection('snippets').doc(`${normalizedCategory}_${Number(item.legacyId)}`)
        : db.collection('snippets').doc();

      batch.set(docRef, {
        category: normalizedCategory,
        legacyId: Number(item.legacyId) || 0,
        title: String(item.title || '').trim(),
        description: String(item.description || ''),
        link: String(item.link || '').trim(),
        keywords: normalizeKeywords(item.keywords),
        createdAt: now,
      });
    }

    await batch.commit();
    uploaded += slice.length;
  }

  await db
    .collection('categories')
    .doc(normalizedCategory)
    .set(
      {
        name: normalizedCategory,
        count: admin.firestore.FieldValue.increment(uploaded),
        updatedAt: now,
      },
      { merge: true }
    );

  return { uploaded, category: normalizedCategory };
}

/**
 * Save scraped exchange rates (used by Crawling/Example1/dbworker.js).
 * @param {Record<string, unknown>} ratesObj
 */
async function saveExchangeRates(ratesObj) {
  const db = getDb();
  const now = new Date();
  const docId = `${now.getDate()}-${now.getMonth() + 1}-${now.getFullYear()}`;
  await db.collection('Rates').doc(docId).set({
    rates: JSON.stringify(ratesObj),
    updatedAt: admin.firestore.Timestamp.now(),
  });
  return docId;
}

module.exports = {
  admin,
  getDb,
  uploadSnippet,
  uploadSnippetsBatch,
  saveExchangeRates,
};
