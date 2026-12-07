==============================
 frameworks  nodejs  how to check if sqlite table exists in nodejs  
==============================
const sqlite3 = require( 'sqlite3' );
const db = new sqlite3.Database( './db.sqlite' );

db.get( 'SELECT name FROM sqlite_master WHERE type=table AND name=?', tbl, ( err, row ) => {
  if ( err ) { console.error( err ); }
} );const sqlite3 = require( 'sqlite3' );
const db = new sqlite3.Database( './db.sqlite' );

db.get( 'SELECT name FROM sqlite_master WHERE type=table AND name=?', tbl, ( err, row ) => {
	if ( err ) { console.error( err ); }
} );  
==============================
227 at  Thu Oct 14 2021 20:40:25 GMT+0100 (GMT+01:00)
==============================
