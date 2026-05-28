# Audit technique — Site Tiff & Co

**Date** : 2026-05-28
**Périmètre** : 7 pages HTML statiques (`index.html`, `salon.html`, `prestations.html`, `galerie.html`, `contact.html`, `cgv.html`, `mentions-legales.html`)
**Méthode** : analyse statique (HTML, CSS, JS, liens, accessibilité, SEO, perf). Le rendu visuel en navigateur n'a pas pu être testé (Chromium bloqué par la politique réseau de la sandbox d'exécution).

---

## 🔴 Bugs critiques

| # | Bug | Détail |
|---|-----|--------|
| 1 | **Lien Instagram cassé** sur **toutes les pages** | `href="https://www.instagram.com/"` (page d'accueil d'Instagram, pas le compte du salon) — `cgv.html:534`, `contact.html:723`, `mentions-legales.html:498`, `prestations.html:902`, `index.html:1227`, `galerie.html:778`, `salon.html:774` |
| 2 | **Formulaire de contact via `mailto:`** | `contact.html:668` — `action="mailto:..." method="post" enctype="text/plain"`. Ne fonctionne pas de façon fiable : sur mobile/desktop sans client mail configuré, le clic ne fait rien ou ouvre un éditeur vide. Mauvaise UX, perte de prospects garantie. Expose aussi `tiffandco.contact@gmail.com` à 7 endroits → scrapers/spam. |
| 3 | **Apostrophe non encodée dans l'URL Google Maps** | `Saint-Cyr-l'École` dans `href="https://maps.google.com/?q=..."` (`cgv.html:556`, `contact.html:624`, `mentions-legales.html:520`) — devrait être `Saint-Cyr-l%27%C3%89cole`. Tidy le signale comme « malformed URI ». |
| 4 | **Coordonnées OpenStreetMap légèrement décalées** | `contact.html:710` — marker à `48.8000, 2.0639`. Rue Marceau à Saint-Cyr-l'École est à ~`48.7991, 2.0688` → décalage d'environ 300 m. |
| 5 | **Menu burger mobile ne se ferme pas après clic sur un lien** | Toutes les pages — l'event listener ne ferme que sur clic du burger lui-même. Sur mobile, après navigation interne, le menu reste ouvert. |

---

## 🟠 SEO (graves manques)

| # | Manque | Impact |
|---|--------|--------|
| 6 | **0 balise Open Graph** (toutes les pages) | Partage sur Facebook, WhatsApp, iMessage, LinkedIn → vignette moche/cassée |
| 7 | **0 balise Twitter Card** | Idem sur Twitter/X |
| 8 | **0 balise `rel="canonical"`** | Risque de duplicate content pour Google |
| 9 | **0 JSON-LD `LocalBusiness`** | Crucial pour un commerce local. Sans ça, pas de rich snippet Google (horaires, étoiles, plan), positionnement local affaibli |
| 10 | **Meta description prestations imprécise** | `"bain 50€"` — le mot "bain" seul n'apparaît pas ; le 50 € correspond en réalité au "Bain complet Basset/Beagle" |
| 11 | Pas de meta `robots`, pas de `sitemap.xml`, pas de `robots.txt` | |

---

## 🟡 Performance

| # | Constat | Impact |
|---|---------|--------|
| 12 | **Toutes les images sont en base64 inline** | `galerie.html` = 3 Mo, `index.html` = 1,2 Mo, `salon.html` = 530 Ko. Le navigateur **ne peut pas mettre en cache** ces images → re-téléchargées à chaque page. Lazy-loading impossible. Pas de WebP/AVIF. |
| 13 | **CSS et JS dupliqués** dans chaque fichier (400 → 944 lignes de CSS par page) | Le navigateur télécharge le même CSS 7 fois |
| 14 | **Google Fonts chargé en runtime** | Bloque le rendu + transfert d'IP vers Google (cf. point RGPD plus bas) |

### Poids des pages

| Fichier | Lignes | Poids total | Images base64 |
|---------|-------:|------------:|--------------:|
| `galerie.html` | 849 | 3 Mo | 19 (~2,9 Mo) |
| `index.html` | 1298 | 1,2 Mo | 9 (~1,1 Mo) |
| `salon.html` | 845 | 530 Ko | 5 |
| `prestations.html` | 973 | 320 Ko | 4 |
| `contact.html` | 794 | 300 Ko | 4 |
| `cgv.html` | 605 | 105 Ko | 3 |
| `mentions-legales.html` | 569 | 103 Ko | 3 |

---

## 🟡 Conformité / sécurité

| # | Point | Détail |
|---|-------|--------|
| 15 | **RGPD — Google Fonts** | Chargé depuis `fonts.googleapis.com` (toutes les pages) → IP du visiteur envoyée à Google sans consentement. La CNIL a déjà sanctionné des sites pour ça. Solution : self-héberger les fonts. |
| 16 | **iframe OpenStreetMap sans `sandbox` ni `referrerpolicy`** | `contact.html:709` |
| 17 | **Liens externes avec `rel="noopener"` seulement** | Devrait être `rel="noopener noreferrer"` (bonne pratique) |
| 18 | Pas de bannière cookies | Aucun cookie tiers visible, mais Google Fonts seul change déjà le statut RGPD |

---

## 🟢 Ce qui va bien

- ✅ Téléphone (`06 86 04 44 39`), email (`tiffandco.contact@gmail.com`), adresse (`12 rue Marceau, 78210 Saint-Cyr-l'École`) **cohérents** sur les 7 pages
- ✅ Menu navigation **identique** sur toutes les pages
- ✅ Tous les **liens internes valides** (y compris ancres `#nac`, `#toilettage`, `#gardiennage`, `#soins-additionnels`)
- ✅ Pas d'**IDs dupliqués** dans aucune page
- ✅ Un seul `<h1>` par page
- ✅ Tous les `<img>` ont un attribut `alt`
- ✅ Filtres galerie cohérents (`data-filter` ↔ `data-type` : chiens 7, chats 4, NAC 3)
- ✅ DOCTYPE, `lang="fr"`, `<meta viewport>` présents partout
- ✅ Aucune erreur HTML structurelle (validation Tidy)
- ✅ `target="_blank"` toujours accompagné d'au moins `rel="noopener"`
- ✅ `aria-label` cohérents sur les boutons icônes (Menu, Accueil, Facebook, Instagram)

---

## Priorité de correction recommandée

| Ordre | Tâche | Effort estimé |
|-------|-------|--------------:|
| 1 | Corriger le lien Instagram → vrai compte du salon | 5 min |
| 2 | Remplacer le formulaire `mailto:` par un vrai service (Formspree / Netlify Forms / Hunimalis) | 30 min |
| 3 | Ajouter Open Graph + JSON-LD `LocalBusiness` sur `index.html` | 15 min |
| 4 | Fermer le burger menu au clic sur un lien | 10 min |
| 5 | Corriger l'apostrophe dans l'URL Google Maps + recaler les coordonnées OSM | 10 min |
| 6 | Self-héberger Google Fonts + extraire CSS/images en fichiers séparés | 1 h |
| 7 | Ajouter `canonical`, `robots`, `sitemap.xml` | 20 min |

---

## Limites de l'audit

- ❌ Rendu visuel non testé en navigateur (Chromium non disponible dans l'environnement)
- ❌ Responsive mobile non testé visuellement
- ❌ Contraste de couleurs non mesuré
- ❌ Vitesse de chargement réelle non mesurée (Lighthouse non exécutable)
- ❌ Tests d'envoi réel du formulaire de contact non effectués
