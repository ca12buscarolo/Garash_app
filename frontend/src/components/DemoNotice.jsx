function DemoNotice() {
  return (
    <div className="flex items-start gap-2 rounded-lg border border-tertiary/20 bg-tertiary-container/10 px-3 py-2 text-body-sm text-on-surface-variant">
      <span className="material-symbols-outlined mt-0.5 text-[16px] text-tertiary" aria-hidden="true">
        science
      </span>
      <p>
        <strong className="font-semibold text-tertiary">Prototipo visual:</strong> contenido de demostración;
        descubrimiento, audio y métricas aún no se guardan en el backend.
      </p>
    </div>
  );
}

export default DemoNotice;
