export function PillarsDiagram() {
  return (
    <div className="pillars-diagram-wrap">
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
          cx="230"
          cy="190"
          r="128"
          fill="none"
          stroke="#26262f"
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />
        <line x1="230" y1="54" x2="230" y2="128" stroke="#c59b5f" strokeOpacity="0.45" strokeWidth="1.25" />
        <line x1="230" y1="252" x2="230" y2="326" stroke="#c59b5f" strokeOpacity="0.45" strokeWidth="1.25" />
        <line x1="86" y1="190" x2="158" y2="190" stroke="#c59b5f" strokeOpacity="0.45" strokeWidth="1.25" />
        <line x1="302" y1="190" x2="374" y2="190" stroke="#c59b5f" strokeOpacity="0.45" strokeWidth="1.25" />

        {/* Núcleo central */}
        <circle
          cx="230"
          cy="190"
          r="68"
          fill="#16161b"
          stroke="#c59b5f"
          strokeWidth="1.5"
        />
        <text
          x="230"
          y="182"
          textAnchor="middle"
          fill="#f3efe6"
          fontSize="14"
          fontWeight="600"
        >
          Composição
        </text>
        <text
          x="230"
          y="200"
          textAnchor="middle"
          fill="#f3efe6"
          fontSize="14"
          fontWeight="600"
        >
          Corporal
        </text>
        <text
          x="230"
          y="219"
          textAnchor="middle"
          fill="#928a7e"
          fontSize="11"
        >
          + Contexto pessoal
        </text>

        {/* Topo: Sono */}
        <rect
          x="166"
          y="18"
          width="128"
          height="42"
          rx="10"
          fill="#101014"
          stroke="#3a3a46"
          strokeWidth="1.25"
        />
        <text x="230" y="44" textAnchor="middle" fill="#e6d8c0" fontSize="13.5" fontWeight="500">
          Sono
        </text>

        {/* Direita: Hidratação */}
        <rect
          x="324"
          y="169"
          width="124"
          height="42"
          rx="10"
          fill="#101014"
          stroke="#3a3a46"
          strokeWidth="1.25"
        />
        <text x="386" y="195" textAnchor="middle" fill="#e6d8c0" fontSize="13.5" fontWeight="500">
          Hidratação
        </text>

        {/* Base: Alimentação */}
        <rect
          x="166"
          y="320"
          width="128"
          height="42"
          rx="10"
          fill="#101014"
          stroke="#3a3a46"
          strokeWidth="1.25"
        />
        <text x="230" y="346" textAnchor="middle" fill="#e6d8c0" fontSize="13.5" fontWeight="500">
          Alimentação
        </text>

        {/* Esquerda: Atividade Física */}
        <rect
          x="12"
          y="169"
          width="128"
          height="42"
          rx="10"
          fill="#101014"
          stroke="#3a3a46"
          strokeWidth="1.25"
        />
        <text x="76" y="195" textAnchor="middle" fill="#e6d8c0" fontSize="13.5" fontWeight="500">
          Atividade física
        </text>
      </svg>
    </div>
  );
}
