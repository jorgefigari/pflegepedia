// Erzeugt aus einem Ordner mit Institutions-JSON (privat, NICHT im öffentlichen Repo)
// eine Datei für: npx wrangler kv bulk put --binding CONTENT kv.json
// Aufruf: node kv-export.mjs <ordner> <codes.json> > kv.json
// codes.json: { "klinik-beispiel": "ABCD-EFGH-JKLM" }
import { readFileSync, readdirSync } from "node:fs";
import { createHash, randomInt } from "node:crypto";
import { join } from "node:path";

const norm = (c) => c.toUpperCase().replace(/[^A-Z0-9]/g, "");
const sha = (t) => createHash("sha256").update(t).digest("hex");

export function neuerCode() {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // ohne 0/O, 1/I
  return [0, 1, 2].map(() => Array.from({ length: 4 }, () => abc[randomInt(abc.length)]).join("")).join("-");
}

if (process.argv[1].endsWith("kv-export.mjs")) {
  const [dir, codesFile] = process.argv.slice(2);
  if (!dir || !codesFile) { console.error("Aufruf: node kv-export.mjs <ordner> <codes.json>  |  Neuer Code: " + neuerCode()); process.exit(1); }
  const codes = JSON.parse(readFileSync(codesFile, "utf8"));
  const out = [];
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const inst = JSON.parse(readFileSync(join(dir, f), "utf8"));
    const code = codes[inst.id];
    if (!code) { console.error(`Kein Code für ${inst.id}`); process.exit(1); }
    out.push({ key: `inst:${sha(norm(code))}`, value: JSON.stringify({ id: inst.id, name: inst.name, profil: inst.profil || {} }) });
    out.push({ key: `nuggets:${inst.id}`, value: JSON.stringify(inst.nuggets) });
  }
  process.stdout.write(JSON.stringify(out, null, 2));
}
