# Brancher school.inpowher.org

Un seul projet Vercel, un seul dépôt, deux noms de domaine.

```
inpowher.org          →  la page d'accueil habituelle
school.inpowher.org   →  la Business School
```

Les deux servent exactement le même code. C'est le navigateur qui regarde
le nom de domaine et affiche la bonne page d'accueil. Rien à dupliquer,
rien à maintenir en double.

---

## 1. Ajouter le domaine dans Vercel

Projet → **Settings → Domains → Add**

```
school.inpowher.org
```

Vercel va afficher l'enregistrement DNS à créer. Ne coche pas « Redirect
to another domain » : on veut que l'adresse reste `school.inpowher.org`
dans la barre d'adresse, pas qu'elle rebondisse vers inpowher.org.

---

## 2. Créer l'enregistrement DNS

Chez ton registrar (là où tu gères inpowher.org) :

```
Type    CNAME
Nom     school
Valeur  cname.vercel-dns.com.
TTL     automatique (ou 3600)
```

Le point final après `.com` compte chez certains registrars.

Si inpowher.org est déjà géré par les serveurs de noms de Vercel, cette
étape se fait toute seule : Vercel crée l'enregistrement quand tu ajoutes
le domaine.

Compter de cinq minutes à une heure pour la propagation, puis Vercel émet
le certificat HTTPS automatiquement.

---

## 3. Réglages du projet

Si tu rebranches le projet depuis zéro :

```
Framework Preset   Vite
Build Command      npm run build
Output Directory   dist
Install Command    npm install
Node.js Version    22.x
```

---

## 4. Vérifier que ça marche

| Adresse | Ce que tu dois voir |
|---|---|
| `inpowher.org` | « Trouver des clients, ça s'apprend. » |
| `inpowher.org/business-school` | L'école |
| `school.inpowher.org` | L'école, avec « business school » sous le logo |
| `school.inpowher.org/parcours` | La page des parcours du site principal |

La dernière ligne n'est pas une erreur : les deux domaines servent le même
site. Seule la racine change selon la porte d'entrée.

---

## 5. Ce qui se passe dans le code

Trois fichiers portent cette logique, c'est tout.

**`src/lib/domaine.ts`** — regarde `window.location.hostname` et répond à
deux questions : est-ce qu'on est sur l'école, et quelle adresse de bilan
utiliser.

**`src/App.tsx`** — la route `/` affiche la Business School si on est sur
l'école, la page d'accueil sinon. La route `/business-school` existe en
plus, pour que la page reste atteignable depuis inpowher.org.

**`vercel.json`** — une réécriture pour `/business-school`, comme pour
toutes les autres routes. Sans elle, un rafraîchissement sur cette adresse
renverrait une 404.

Pourquoi côté navigateur et pas côté serveur : une réécriture Vercel change
le fichier servi, pas l'adresse que le navigateur affiche. Le routeur React
lirait toujours `/` et afficherait la page d'accueil. La détection doit donc
se faire là où le routeur lit l'adresse.

---

## 6. Le bilan

Le bilan vit sur son propre domaine, et le paramètre `src` dit d'où vient
la personne :

```
inpowher.org          →  https://bilan.inpowher.org/?src=site
school.inpowher.org   →  https://bilan.inpowher.org/?src=school
```

Le bouton « Faire mon bilan » est en haut à gauche de l'en-tête, à côté du
logo, sur les deux domaines. Il prend la bonne adresse tout seul.

`bilan.inpowher.org` est un projet séparé : il n'a rien à voir avec ce
dépôt, et il garde ses propres réglages Vercel.
