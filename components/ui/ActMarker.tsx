interface ActMarkerProps {
  numeral: string;
  label: string;
}

/**
 * Marcador de capítulo (II — Método). É orientação editorial: a hairline se
 * desenha quando o marcador entra na leitura e o conjunto é decorativo para
 * leitores de tela, que já recebem os títulos reais de cada seção.
 */
export function ActMarker({ numeral, label }: ActMarkerProps) {
  return (
    <div className="container">
      <p className="act-marker" data-reveal aria-hidden="true">
        <span className="act-marker__numeral">{numeral}</span>
        <span className="act-marker__rule" />
        <span className="act-marker__label">{label}</span>
      </p>
    </div>
  );
}
