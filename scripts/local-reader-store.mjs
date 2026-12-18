import { DatabaseSync } from 'node:sqlite';
import { choices } from '../api/reader.mjs';

export function createLocalReaderStore(filename) {
  const db = new DatabaseSync(filename);
  db.exec(`
    PRAGMA busy_timeout = 3000;
    CREATE TABLE IF NOT EXISTS vote (voter TEXT PRIMARY KEY, choice TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS comment (
      sequence INTEGER PRIMARY KEY AUTOINCREMENT, id TEXT UNIQUE NOT NULL, payload TEXT NOT NULL
    );
  `);
  const queries = {
    choice: db.prepare('SELECT choice FROM vote WHERE voter = ?'),
    totals: db.prepare('SELECT choice, count(*) AS count FROM vote GROUP BY choice'),
    vote: db.prepare('INSERT INTO vote VALUES (?, ?) ON CONFLICT(voter) DO UPDATE SET choice = excluded.choice'),
    comments: db.prepare('SELECT sequence, payload FROM comment WHERE sequence < ? ORDER BY sequence DESC LIMIT 9'),
    count: db.prepare('SELECT count(*) AS count FROM comment'),
    comment: db.prepare('INSERT OR IGNORE INTO comment (id, payload) VALUES (?, ?)')
  };
  return {
    read(voter, cursor) {
      const totals = new Map(queries.totals.all().map(row => [row.choice, row.count]));
      const rows = queries.comments.all(cursor ? Number(cursor) : Number.MAX_SAFE_INTEGER);
      return {
        choice: queries.choice.get(voter)?.choice ?? null,
        counts: choices.map(choice => totals.get(choice) || 0),
        comments: rows.slice(0, 8).map(row => JSON.parse(row.payload)),
        next: rows.length > 8 ? String(rows[7].sequence) : null,
        commentCount: queries.count.get().count
      };
    },
    vote(voter, choice) {
      queries.vote.run(voter, choice);
      return true;
    },
    comment(_voter, comment) {
      queries.comment.run(comment.id, JSON.stringify(comment));
      return true;
    }
  };
}
