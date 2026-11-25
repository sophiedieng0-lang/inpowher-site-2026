import { WEBHOOK } from "../data/content";

/**
 * L'envoi d'un lead vers Make (ou Zapier, ou n'importe quel webhook).
 *
 * Pourquoi ce fichier existe plutôt qu'un fetch dans chaque formulaire :
 * l'envoi depuis un navigateur vers un autre domaine se heurte au CORS. Si on
 * envoie du `application/json`, le navigateur commence par une requête OPTIONS
 * « est-ce que j'ai le droit ? » — et si le webhook n'y répond pas, le lead est
 * perdu sans qu'on le voie.
 *
 * On envoie donc en `application/x-www-form-urlencoded` : c'est le format d'un
 * formulaire HTML ordinaire, le navigateur ne demande pas la permission, et
 * Make range chaque champ sous son propre nom. Ça marche pareil avec Zapier,
 * n8n ou un script Google Sheets.
 *
 * `keepalive` garantit que la requête part même si la page change tout de suite
 * après (elle clique sur le lien de rendez-vous : la requête survit).
 */
/**
 * Tous les champs du site, dans un ordre fixe.
 *
 * Make détermine la structure des données à partir du PREMIER envoi qu'il
 * reçoit. Si le formulaire A envoie 4 champs et le formulaire B en envoie 6,
 * les deux derniers n'existent pas pour Make et le mapping casse en silence.
 * On envoie donc toujours les mêmes clés — vides quand elles ne servent pas.
 */
const CHAMPS = {
  type: "",
  parcours: "",
  prenom: "",
  email: "",
  whatsapp: "",
  contexte: "",
  stade: "",
  blocage: "",
  echeance: "",
  ressource: "",
  consentement: "",
  date: "",
} as const;

export async function envoyerLead(brut: Record<string, string>): Promise<void> {
  const payload: Record<string, string> = { ...CHAMPS, ...brut };
  payload.date = payload.date || new Date().toISOString();

  if (!WEBHOOK) {
    // Mode démo : rien n'est branché, on garde une trace locale pour pouvoir
    // vérifier que les formulaires collectent bien les bonnes données.
    try {
      const prev = JSON.parse(localStorage.getItem("inpowher_leads") || "[]");
      localStorage.setItem("inpowher_leads", JSON.stringify([...prev, payload]));
    } catch {
      /* navigation privée : on laisse passer */
    }
    return;
  }

  const corps = new URLSearchParams();
  for (const [k, v] of Object.entries(payload)) corps.append(k, v ?? "");

  try {
    await fetch(WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
      body: corps.toString(),
      keepalive: true,
    });
  } catch {
    /* On ne bloque JAMAIS la visiteuse sur une erreur réseau : elle a fait sa
       part, la suite du tunnel doit s'ouvrir quand même. */
  }
}
