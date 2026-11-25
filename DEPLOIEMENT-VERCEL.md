# Mettre le site en ligne sur Vercel

Deux façons. La première est la plus rapide, la seconde est celle que tu voudras
garder sur la durée.

---

## Option A — En ligne en 5 minutes (ligne de commande)

```bash
cd inpowher-site
npm install
npx vercel
```

Vercel te pose 3 ou 4 questions (se connecter, nom du projet, dossier — laisse
les valeurs proposées). Il détecte Vite tout seul.

Quand tu es contente du résultat, passe en production :

```bash
npx vercel --prod
```

---

## Option B — Via GitHub (recommandé pour la suite)

L'avantage : chaque fois que tu modifies le site, Vercel le remet en ligne tout
seul. Et tu as un historique de tes versions.

1. Crée un dépôt vide sur github.com (privé, c'est très bien).
2. Dans le dossier du projet :

```bash
cd inpowher-site
git init
git add .
git commit -m "Site InPowher"
git branch -M main
git remote add origin https://github.com/TON-COMPTE/inpowher-site.git
git push -u origin main
```

3. Sur vercel.com → **Add New → Project** → choisis ce dépôt → **Deploy**.

---

## Ce que Vercel doit détecter tout seul

Si jamais il te demande, voici les bonnes valeurs :

| Champ | Valeur |
|---|---|
| Framework | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

Le fichier `vercel.json` est déjà dans le projet : il dit à Vercel de renvoyer
toutes les URL vers `index.html`. Sans lui, `/parcours/starther` renverrait une
page 404 si quelqu'un y arrive en direct ou rafraîchit la page. N'y touche pas.

---

## Ton nom de domaine

Une fois le site en ligne : projet Vercel → **Settings → Domains** → ajoute
`inpowher.fr` (ou le tien). Vercel t'indique les deux lignes à copier chez ton
hébergeur de domaine. Le certificat HTTPS est automatique.

---

## Ce qui reste à remplir

Ces éléments sont en place dans le code mais attendent tes fichiers. Tant qu'ils
ne sont pas là, rien ne casse — le site fonctionne.

### 1. Le webhook du formulaire — le plus urgent

`src/data/content.ts` :

```ts
export const WEBHOOK = "";
```

Mets l'URL de ton webhook Make ou Zapier. **Tant que c'est vide, le bilan
business s'affiche et se remplit, mais les réponses ne partent nulle part.**
À brancher avant d'envoyer du trafic, sinon tu perds des leads sans le voir.

### ~~2. Les 3 VSL des parcours~~ — fait

Les trois VSL sont hébergées sur Bunny Stream (bibliothèque 753216) et branchées
dans `src/data/content.ts`, objet `VIDEOS`. Le lecteur accepte indifféremment un
lien Bunny, un lien YouTube d'intégration, ou un fichier `.mp4` local : il
reconnaît le format tout seul. Pour en changer une, remplace juste la ligne.

### 3. Les photos du fil conducteur (page Histoire)

Dépose une photo par événement dans `public/media/histoire/`, nommées
`event-01.jpg` à `event-16.jpg`. Le `LISEZ-MOI.txt` du dossier donne la
correspondance complète : numéro, nom de l'événement, ville, date. Format
paysage 4/3, 1200 px de large environ. Une photo manquante ne casse rien : la
carte s'affiche sans image.

### 4. Ton logo

Mets ton SVG dans `public/media/logo/inpowher.svg`, puis dans
`src/components/Logo.tsx` remplace :

```ts
const LOGO_SRC = "";
```

par

```ts
const LOGO_SRC = "/media/logo/inpowher.svg";
```

En attendant, c'est le logo typographique qui s'affiche.

### 5. La phrase de Priscilla

`src/data/content.ts`, entrée `priscilla` dans `TEMOIGNAGES`. La citation
actuelle est inventée, elle est marquée d'un ⚠️ dans le fichier. Mets ses vrais
mots.

---

## Ce que le webhook reçoit

Trois formulaires envoient vers la même URL. Tu les distingues par le champ
`type` :

| `type` | D'où ça vient | Champs |
|---|---|---|
| `acces-vsl` | Le déverrouillage d'une VSL | email, whatsapp, parcours |
| `questionnaire-vsl` | Les 3 questions sous la VSL | stade, blocage, echeance, parcours |
| `bilan-business` / `formation-offerte` | Les formulaires longs | prenom, email, whatsapp, contexte, parcours |

Dans Make, un seul scénario suffit : un routeur sur `type`, et trois branches.
Les réponses `questionnaire-vsl` sont celles à lire avant chaque appel — c'est
là que tu sais par quoi ouvrir.

---

## Où changer quoi

| Ce que tu veux modifier | Où |
|---|---|
| Tous les textes, chiffres, témoignages, FAQ | `src/data/content.ts` |
| Les 16 événements du fil conducteur | `src/pages/Histoire.tsx`, tableau `FIL` |
| La lettre de Sophie | `src/pages/Histoire.tsx` |
| Les 4 étapes de l'offre Studio | `src/data/content.ts`, `STUDIO_OFFRE` |
| Les 4 cas d'usage Studio | `src/data/content.ts`, `STUDIO_CAS` |
| La vidéo Bunny du Studio | `src/data/content.ts`, `STUDIO_BUNNY` |
| Le lien de prise de rendez-vous | `src/data/content.ts`, `ICLOSED_URL` |
| Le flux Instagram | `src/data/content.ts`, `BEHOLD_FEED_ID` |

---

## Les vidéos et le poids du site

Les vidéos du site pèsent environ 60 Mo au total. Sur Vercel ça passe, mais
elles sont servies en entier : une visiteuse en 4G qui fait défiler « Elles
l'ont fait » télécharge tout ce qui passe à l'écran.

Quand tu auras un peu de trafic, monte-les sur **Bunny Stream** — tu as déjà un
compte (bibliothèque 753216) pour la vidéo du Studio. Bunny sert la qualité
adaptée à la connexion de chacune : plein écran net en wifi, version légère en
4G. Ça allège ton site et ça améliore le référencement.

Ce n'est pas urgent. Mets le site en ligne d'abord.
