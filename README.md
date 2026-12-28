# Programmering i Python

Interaktiv kurs på svenska med upplägg efter kursplanen för Chalmers DAT457 *Introduktion till programmering i Python* (4,5 hp). Tio moduler, två laborationer och en övningsdugga. Python körs direkt i webbläsaren med Pyodide, och kursen kan installeras som app (PWA) och fungerar offline när den har laddats en gång.

## Publicera på GitHub Pages

1. Skapa ett nytt publikt repo, till exempel `Pythonkurs`.
2. Ladda upp alla filer och mappen `icons` som de är, i repots rot.
3. Gå till Settings → Pages, välj *Deploy from a branch*, grenen `main` och mappen `/ (root)`.
4. Efter någon minut finns kursen på `https://<användarnamn>.github.io/Pythonkurs/`.

## Installera som app

- Android och Chrome/Edge på dator: knappen *Installera som app* på översikten, eller webbläsarens meny.
- iPhone och iPad: öppna sidan i Safari, tryck på Dela och välj *Lägg till på hemskärmen*.

## Filer

| Fil | Innehåll |
|---|---|
| `index.html` | Sidans skal och stil |
| `app.js` | Kursmotorn: navigering, editor, rättning, dugga, app-installation |
| `content-a.js`, `content-b.js` | Modul 1–5 och 6–10 |
| `labs.js` | Laboration 1 och 2 |
| `py-worker.js` | Python (Pyodide) i en Web Worker, med kursens datafiler |
| `sw.js`, `manifest.webmanifest`, `icons/` | Appen och offlinestödet |

Vid ändringar i filerna: höj `VERSION` i `sw.js` så att installerade appar hämtar den nya versionen.

## Licens

Egen bearbetning, inte officiellt kursmaterial från Chalmers. Delar bygger på MIT OpenCourseWare 6.0001 (CC BY-NC-SA 4.0), och kursen delas under samma licens.
