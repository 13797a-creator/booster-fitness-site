// Après « PAGES=1 next build » : le site vit dans un sous-dossier sur GitHub Pages,
// il faut donc préfixer les chemins des images, de la vidéo et des liens écrits dans les textes.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const BASE = "/booster-fitness-site";

async function parcourir(dossier) {
  for (const e of await readdir(dossier, { withFileTypes: true })) {
    const chemin = join(dossier, e.name);
    if (e.isDirectory()) await parcourir(chemin);
    else if (/\.(html|js|css|txt)$/.test(e.name)) {
      const avant = await readFile(chemin, "utf8");
      const apres = avant
        .replace(/(["'`(])\/(img|video)\//g, `$1${BASE}/$2/`)
        .replace(/href=(\\?["'])\/(?!\/|booster-fitness-site\/)/g, `href=$1${BASE}/`);
      if (apres !== avant) await writeFile(chemin, apres);
    }
  }
}
await parcourir("out");
