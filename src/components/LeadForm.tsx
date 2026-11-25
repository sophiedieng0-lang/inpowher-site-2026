import { useState, type FormEvent } from "react";
import { ICLOSED_URL } from "../data/content";
import { envoyerLead } from "../lib/lead";

interface LeadFormProps {
  parcours: string;
  type: string;
  nuit?: boolean;
  showWhatsapp?: boolean;
  titreBouton?: string;
}

/**
 * Le formulaire du tunnel.
 * Prénom + email + WhatsApp → la ressource part, puis on déclenche
 * la prise de rendez-vous iClosed dans la même page.
 */
export default function LeadForm({
  parcours,
  type,
  nuit = false,
  showWhatsapp = true,
  titreBouton = "Recevoir ma formation offerte",
}: LeadFormProps) {
  const [envoye, setEnvoye] = useState(false);
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErreur("");
    const fd = new FormData(e.currentTarget);
    const email = String(fd.get("email") || "").trim();
    const whatsapp = String(fd.get("whatsapp") || "").trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErreur("Vérifie ton adresse email — il manque quelque chose.");
      return;
    }
    if (showWhatsapp && whatsapp.replace(/\D/g, "").length < 8) {
      setErreur("Ton numéro WhatsApp semble incomplet — pense à l'indicatif pays (ex. +33).");
      return;
    }

    const payload = {
      prenom: String(fd.get("prenom") || "").trim(),
      email,
      whatsapp,
      contexte: String(fd.get("contexte") || "").trim(),
      parcours,
      type,
      date: new Date().toISOString(),
    };

    setChargement(true);
    try {
      await envoyerLead(payload);
      setEnvoye(true);
    } catch {
      setErreur("L'envoi a échoué. Réessaie dans quelques secondes.");
    } finally {
      setChargement(false);
    }
  }

  const inputCls = `ip-input ${nuit ? "ip-input-nuit" : ""}`;
  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.82rem",
    fontWeight: 600,
    marginBottom: 7,
    color: nuit ? "rgba(255,255,255,0.8)" : "var(--ink)",
  };

  /* ---------- Étape 2 du tunnel : la prise de rendez-vous ---------- */
  if (envoye) {
    return (
      <div
        className="p-8 text-center"
        style={{
          border: nuit ? "1px solid rgba(255,255,255,0.22)" : "1px dashed rgba(0,0,0,0.22)",
          borderRadius: 22,
        }}
        role="status"
      >
        <p className="ip-label" style={{ color: nuit ? "#fff" : "var(--ink)" }}>
          C'est parti
        </p>
        <p className="ip-h2 mt-3" style={{ fontSize: 25, color: nuit ? "#fff" : "var(--ink)" }}>
          Ta formation arrive par email.
        </p>
        <p className="mt-3" style={{ color: nuit ? "rgba(255,255,255,0.72)" : "var(--ink-soft)" }}>
          Dernière étape : réserve ton <strong>bilan business</strong>. Trente minutes pour faire le
          point sur ton acquisition et repartir avec tes 3 priorités — que tu continues avec nous ou
          non.
        </p>
        <a
          href={ICLOSED_URL}
          target="_blank"
          rel="noreferrer"
          className={`ip-btn ${nuit ? "ip-btn-light" : "ip-btn-dye"} mt-6 inline-flex`}
        >
          Choisir mon créneau <span className="ip-arrow">→</span>
        </a>
      </div>
    );
  }

  /* ---------- Étape 1 du tunnel : email + WhatsApp ---------- */
  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`prenom-${type}`} style={labelStyle}>
            Ton prénom
          </label>
          <input id={`prenom-${type}`} name="prenom" required placeholder="Aïssatou" className={inputCls} />
        </div>
        <div>
          <label htmlFor={`email-${type}`} style={labelStyle}>
            Ton email
          </label>
          <input
            id={`email-${type}`}
            name="email"
            type="email"
            required
            placeholder="toi@exemple.com"
            className={inputCls}
          />
        </div>
      </div>

      {showWhatsapp && (
        <div>
          <label htmlFor={`whatsapp-${type}`} style={labelStyle}>
            Ton WhatsApp
          </label>
          <input
            id={`whatsapp-${type}`}
            name="whatsapp"
            type="tel"
            required
            placeholder="+33 6 12 34 56 78"
            className={inputCls}
          />
          <p
            style={{
              fontSize: 13,
              color: nuit ? "rgba(255,255,255,0.5)" : "var(--ink-soft)",
              margin: "7px 0 0",
            }}
          >
            Avec l'indicatif pays — c'est là qu'on t'envoie le lien de la formation.
          </p>
        </div>
      )}

      <div>
        <label htmlFor={`contexte-${type}`} style={labelStyle}>
          Où tu en es, en une ligne <span style={{ fontWeight: 400, opacity: 0.6 }}>(facultatif)</span>
        </label>
        <input
          id={`contexte-${type}`}
          name="contexte"
          placeholder="Je viens de lancer mon activité de…"
          className={inputCls}
        />
      </div>

      {erreur && (
        <p role="alert" style={{ color: nuit ? "#ffb4a8" : "#c0392b", fontSize: 15, margin: 0 }}>
          {erreur}
        </p>
      )}

      <button
        type="submit"
        disabled={chargement}
        className={`ip-btn ${nuit ? "ip-btn-light" : "ip-btn-dye"} w-full justify-center`}
        style={{ opacity: chargement ? 0.7 : 1 }}
      >
        {chargement ? "Envoi en cours…" : titreBouton} <span className="ip-arrow">→</span>
      </button>

      <p
        className="text-center"
        style={{
          fontSize: 13.5,
          color: nuit ? "rgba(255,255,255,0.55)" : "var(--ink-soft)",
          margin: 0,
        }}
      >
        Zéro spam. Tes données servent uniquement à t'envoyer la formation et ton invitation.
      </p>
    </form>
  );
}
