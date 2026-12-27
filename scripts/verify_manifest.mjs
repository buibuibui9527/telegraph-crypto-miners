import fs from 'node:fs';

const manifest = JSON.parse(fs.readFileSync('eval/MANIFEST.json', 'utf8'));
let totalLocal = 0;

for (const b of manifest.batches) {
  const lines = fs.readFileSync(b.file, 'utf8').trim().split(/\r?\n/);
  lines.forEach((line, i) => {
    const row = JSON.parse(line);
    for (const key of ['prompt', 'truth', 'chosen', 'rejected']) {
      if (typeof row[key] !== 'string' || !row[key].trim()) {
        throw new Error(`${b.file}:${i + 1} missing non-empty "${key}"`);
      }
    }
  });
  totalLocal += lines.length;
  console.log(`PASS | ${b.intent.padEnd(30)} | ${b.file.padEnd(48)} | rows=${String(lines.length).padStart(2)} | submitted=${b.submittedCount}`);
}

const hashCount = Object.values(manifest.submittedHashesByIntent).reduce((sum, arr) => sum + arr.length, 0);
if (hashCount !== manifest.totals.submittedItems) {
  throw new Error(`Hash inventory mismatch: ${hashCount} != ${manifest.totals.submittedItems}`);
}
console.log(`\nALL_PASSED | batches=${manifest.batches.length} | local_rows=${totalLocal} | submitted_on_anjoman=${manifest.totals.submittedItems} | active_intents=${manifest.totals.activeIntents} | verified_hashes=${hashCount}`);
