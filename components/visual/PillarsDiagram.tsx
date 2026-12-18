export function PillarsDiagram() {
  return (
    <div className="pillars-diagram-wrap" data-reveal-item>
      <svg
        className="pillars-diagram"
        viewBox="0 0 460 380"
        role="img"
        aria-labelledby="pillars-diagram-title pillars-diagram-desc"
      >
        <title id="pillars-diagram-title">
          Diagrama conceitual dos quatro pilares de investigação nutricional
        </title>
        <desc id="pillars-diagram-desc">
          Sono, Hidratação, Atividade Física e Alimentação conectados ao centro
          de Composição Corporal e Contexto Pessoal.
        </desc>

        {/* Órbita e linhas de conexão */}
        <circle
          className="pillars-diagram__orbit"
          cx="230"
          cy="190"
          r="128"
          fill="none"
          stroke="var(--diagram-orbit, #2E2E38)"
          strokeWidth="1.5"
          strokeDasharray="4 6"
          vectorEffect="non-scaling-stroke"
        />
        <line
          className="pillars-diagram__spoke"
          data-pillar="sono"
          pathLength={1}
          x1="230"
          y1="54"
          x2="230"
          y2="128"
          stroke="var(--diagram-accent, #CC8F46)"
          strokeOpacity="var(--diagram-spoke-opacity, 0.55)"
          strokeWidth="var(--diagram-spoke-width, 1.25)"
          vectorEffect="non-scaling-stroke"
        />
        <line
          className="pillars-diagram__spoke"
          data-pillar="alimentacao"
          pathLength={1}
          x1="230"
          y1="252"
          x2="230"
          y2="326"
          stroke="var(--diagram-accent, #CC8F46)"
          strokeOpacity="var(--diagram-spoke-opacity, 0.55)"
          strokeWidth="var(--diagram-spoke-width, 1.25)"
          vectorEffect="non-scaling-stroke"
        />
        <line
          className="pillars-diagram__spoke"
          data-pillar="atividade"
          pathLength={1}
          x1="86"
          y1="190"
          x2="158"
          y2="190"
          stroke="var(--diagram-accent, #CC8F46)"
          strokeOpacity="var(--diagram-spoke-opacity, 0.55)"
          strokeWidth="var(--diagram-spoke-width, 1.25)"
          vectorEffect="non-scaling-stroke"
        />
        <line
          className="pillars-diagram__spoke"
          data-pillar="hidratacao"
          pathLength={1}
          x1="302"
          y1="190"
          x2="374"
          y2="190"
          stroke="var(--diagram-accent, #CC8F46)"
          strokeOpacity="var(--diagram-spoke-opacity, 0.55)"
          strokeWidth="var(--diagram-spoke-width, 1.25)"
          vectorEffect="non-scaling-stroke"
        />

        {/* Núcleo central */}
        <g className="pillars-diagram__core">
          <circle
            cx="230"
            cy="190"
            r="68"
            fill="var(--diagram-core-bg, #16161B)"
            stroke="var(--diagram-accent, #CC8F46)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="230"
            y="182"
            textAnchor="middle"
            fill="var(--diagram-title, #F2EDE6)"
            fontSize="14"
            fontWeight="600"
          >
            Composição
          </text>
          <text
            x="230"
            y="200"
            textAnchor="middle"
            fill="var(--diagram-title, #F2EDE6)"
            fontSize="14"
            fontWeight="600"
          >
            Corporal
          </text>
          <text
            x="230"
            y="219"
            textAnchor="middle"
            fill="var(--diagram-subtext, #B8B2A7)"
            fontSize="11"
          >
            + Contexto pessoal
          </text>
        </g>

        {/* Topo: Sono */}
        <g
          className="pillars-diagram__node-group"
          data-pillar="sono"
        >
          <rect
            className="pillars-diagram__node"
            x="166"
            y="18"
            width="128"
            height="42"
            rx="10"
            fill="var(--diagram-node-bg, #0E0E11)"
            stroke="var(--diagram-orbit, #2E2E38)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="230"
            y="44"
            textAnchor="middle"
            fill="var(--diagram-node-text, #E8C48F)"
            fontSize="13.5"
            fontWeight="500"
          >
            Sono
          </text>
        </g>

        {/* Direita: Hidratação */}
        <g
          className="pillars-diagram__node-group"
          data-pillar="hidratacao"
        >
          <rect
            className="pillars-diagram__node"
            x="324"
            y="169"
            width="124"
            height="42"
            rx="10"
            fill="var(--diagram-node-bg, #0E0E11)"
            stroke="var(--diagram-orbit, #2E2E38)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="386"
            y="195"
            textAnchor="middle"
            fill="var(--diagram-node-text, #E8C48F)"
            fontSize="13.5"
            fontWeight="500"
          >
            Hidratação
          </text>
        </g>

        {/* Base: Alimentação */}
        <g
          className="pillars-diagram__node-group"
          data-pillar="alimentacao"
        >
          <rect
            className="pillars-diagram__node"
            x="166"
            y="320"
            width="128"
            height="42"
            rx="10"
            fill="var(--diagram-node-bg, #0E0E11)"
            stroke="var(--diagram-orbit, #2E2E38)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="230"
            y="346"
            textAnchor="middle"
            fill="var(--diagram-node-text, #E8C48F)"
            fontSize="13.5"
            fontWeight="500"
          >
            Alimentação
          </text>
        </g>

        {/* Esquerda: Atividade Física */}
        <g
          className="pillars-diagram__node-group"
          data-pillar="atividade"
        >
          <rect
            className="pillars-diagram__node"
            x="12"
            y="169"
            width="128"
            height="42"
            rx="10"
            fill="var(--diagram-node-bg, #0E0E11)"
            stroke="var(--diagram-orbit, #2E2E38)"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
          <text
            x="76"
            y="195"
            textAnchor="middle"
            fill="var(--diagram-node-text, #E8C48F)"
            fontSize="13.5"
            fontWeight="500"
          >
            Atividade física
          </text>
        </g>
      </svg>
    </div>
  );
}
