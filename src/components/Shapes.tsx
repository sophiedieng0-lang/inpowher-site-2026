/** Arrière-plan : uniquement des halos doux en niveaux de gris. Aucune forme géométrique. */
export default function Shapes({ dark = false }: { dark?: boolean }) {
  return (
    <div className="ip-shapes" aria-hidden>
      <div className={`h-blob h-blob-1 ${dark ? "h-blob-dark" : ""}`} />
      <div className={`h-blob h-blob-2 ${dark ? "h-blob-dark" : ""}`} />
    </div>
  );
}
