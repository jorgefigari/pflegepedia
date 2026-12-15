# Interne Lernnuggets (Cloudflare Worker)

Institutionen geben auf pflegepedia.ch einen Code ein und sehen danach nur ihre eigenen internen Nuggets (z. B. Protokolle).

**Grundsatz:** Vertraulicher Inhalt liegt nie in diesem öffentlichen Repo und nie im ausgelieferten HTML. Er liegt im privaten KV-Speicher von Cloudflare und wird nur nach gültigem Code ausgeliefert. Hier liegt nur der Code des Workers und ein erfundenes Beispiel.

## Ablauf
1. `POST /api/login {code}`: Code wird normalisiert, gehasht (SHA-256) und im KV gesucht. Bei Erfolg: signierte Sitzung als HttpOnly-Cookie (8 Std.), ohne personenbezogene Daten.
2. `GET /api/nuggets`: Übersicht (Titel, Stand) der eigenen Institution.
3. `GET /api/nuggets?slug=…`: Inhalt eines Nuggets.
4. `POST /api/logout`.

Schutz: 5 Fehlversuche pro IP sperren 15 Minuten (IP nur gehasht gespeichert). Codes mit 12 Zeichen (z. B. `ABCD-EFGH-JKLM`), pro Institution einzeln und jederzeit austauschbar.

## Einrichten (einmalig)
```
npx wrangler login
npx wrangler kv namespace create CONTENT   # ID in wrangler.toml eintragen
npx wrangler secret put SESSION_KEY        # langer Zufallswert
npx wrangler deploy
```

## Inhalte hochladen
Inhalte liegen in einem privaten Ordner (z. B. `inhalte/`, per .gitignore ausgeschlossen, oder in einem privaten Repo), eine JSON-Datei pro Institution wie `beispiel/klinik-beispiel.json`.
```
node kv-export.mjs inhalte codes.json > kv.json
npx wrangler kv bulk put --binding CONTENT kv.json
rm kv.json
```

## Tests
`npm test`
