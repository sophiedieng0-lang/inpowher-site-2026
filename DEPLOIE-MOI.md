# Déployer — 3 commandes

```bash
cd "$HOME/inpowher site/inpowher-site"
npm install
npx vercel --prod
```

Vercel détecte Vite tout seul. Le `vercel.json` est déjà là (il évite les 404
sur /parcours/starther) — n'y touche pas.

---

## ⚠️ AVANT d'envoyer du trafic : une ligne

`src/data/content.ts`, ligne 7 :

```ts
export const WEBHOOK = "";
```

Tant que c'est vide, tout marche à l'écran mais **aucune donnée ne t'arrive**.
Les VSL se déverrouillent, le questionnaire se remplit, le rendez-vous
s'affiche — et les réponses restent dans le navigateur de la visiteuse.

Mets l'URL de ton webhook Make (celle qui commence par `https://`, PAS
l'adresse e-mail du Mailhook) :

```ts
export const WEBHOOK = "https://hook.eu2.make.com/tonidentifiant";
```

Puis `npx vercel --prod` à nouveau.

Tu peux déployer sans, pour voir le site en ligne et brancher ton domaine.
Mais pas de pub, pas de story, pas de newsletter avant que la ligne soit
remplie.

---

## Ce qui est dedans

- Les 3 VSL sur Bunny Stream (bibliothèque 753216), verrouillées derrière
  l'email ou le WhatsApp
- « Ce qui est inclus » sur chaque parcours, avec durée et palier de CA
- Le questionnaire 3 questions sous chaque VSL — le lien iClosed n'apparaît
  qu'après
- L'envoi des leads corrigé (format formulaire, pas JSON ; dix champs fixes)

## Ce qui attend encore tes fichiers

| Quoi | Où | Effet si absent |
|---|---|---|
| Ton logo SVG | `public/media/logo/inpowher.svg` + `src/components/Logo.tsx` | Le logotype typographique s'affiche |
| Les 16 photos du fil | `public/media/histoire/event-01.jpg` … `-16.jpg` | Les cartes s'affichent sans image |
| La phrase de Priscilla | `src/data/content.ts`, entrée `priscilla` | Sa carte s'affiche sans citation |

Aucun des trois ne casse quoi que ce soit.

## Le dossier _livraison

Il contient le zip et ses 6 morceaux — 230 Mo pour rien maintenant que tout est
décompressé. Tu peux le mettre à la corbeille.
