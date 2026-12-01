import { useId, useState } from "react";

const modes = [
  { id: "sea", label: "Sea", detail: "FCL & LCL · all-port coverage" },
  { id: "air", label: "Air", detail: "Priority · consolidated · special cargo" },
  { id: "road", label: "Road", detail: "Port drayage · FTL · PTL · project cargo" },
  { id: "rail", label: "Rail", detail: "Gateway ports · inland ICD connectivity" },
];

const destinations = [
  { x: 93, y: 112, label: "MUMBAI PORT", curve: "M326 268 C247 233 200 190" },
  { x: 71, y: 405, label: "MUNDRA", curve: "M337 279 C266 286 199 322" },
  { x: 557, y: 122, label: "PUNE / ICD", curve: "M353 279 C432 251 486 209" },
  { x: 570, y: 430, label: "CHENNAI PORT", curve: "M357 294 C430 326 488 361" },
];

export default function RoutePlot({ compact = false }) {
  const [activeMode, setActiveMode] = useState("sea");
  const gridId = useId();
  const active = modes.find((mode) => mode.id === activeMode);
  const activeDestinations = activeMode === "air" || activeMode === "rail"
    ? destinations.slice(0, 3)
    : destinations;

  return (
    <div className={`route-plot${compact ? " route-plot--compact" : ""}`}>
      <div className="route-plot__topline">
        <span>ULWE / JNPT <i aria-hidden="true" /> NETWORK</span>
        <span>ILLUSTRATIVE · NOT TO SCALE</span>
      </div>
      <svg
        aria-label="Illustrative logistics network centered on Ulwe and JNPT, with connections to ports and inland destinations"
        className="route-plot__map"
        role="img"
        viewBox="0 0 680 510"
      >
        <defs>
          <pattern height="34" id={gridId} patternUnits="userSpaceOnUse" width="34">
            <path d="M34 0H0V34" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth=".7" />
          </pattern>
        </defs>
        <rect height="510" width="680" fill={`url(#${gridId})`} />
        <path
          className="chart-contour"
          d="M28 178C93 137 105 85 169 68s108 24 165 9 114-59 179-38 94 58 145 48M17 204c67-41 95-85 154-94s107 24 162 12 118-63 177-40 103 58 153 53M14 340c70-35 106-54 162-37s99 70 159 56 105-40 164-12 93 71 153 59M28 367c70-32 106-48 151-33s98 66 155 51 108-40 160-12 94 66 151 56"
        />
        {activeDestinations.map((node, index) => (
          <path
            className={`chart-route chart-route--${activeMode}${index === 0 ? " chart-route--lead" : ""}`}
            d={`${node.curve} ${node.x} ${node.y}`}
            key={`${activeMode}-${node.label}`}
          />
        ))}
        {destinations.map((node) => (
          <g className="chart-node" key={node.label}>
            <circle cx={node.x} cy={node.y} r="4.5" />
            <text x={node.x + 12} y={node.y + 4}>{node.label}</text>
          </g>
        ))}
        <g className="chart-hub">
          <circle className="chart-hub__halo" cx="342" cy="283" r="53" />
          <circle className="chart-hub__ring" cx="342" cy="283" r="37" />
          <circle className="chart-hub__point" cx="342" cy="283" r="6" />
          <text className="chart-hub__label" x="342" y="338" textAnchor="middle">ULWE / JNPT</text>
          <text className="chart-hub__sub" x="342" y="355" textAnchor="middle">PRIMARY HUB</text>
        </g>
        <path className="chart-north" d="M625 55v39m0-39-5 9m5-9 5 9" />
        <text className="chart-north__label" x="625" y="44" textAnchor="middle">N</text>
      </svg>
      <div className="route-plot__controls">
        <div aria-label="Choose a freight mode" className="mode-selector" role="group">
          {modes.map((mode) => (
            <button
              aria-pressed={activeMode === mode.id}
              className={activeMode === mode.id ? "is-active" : ""}
              key={mode.id}
              onClick={() => setActiveMode(mode.id)}
              type="button"
            >
              <span className={`mode-dot mode-dot--${mode.id}`} />
              {mode.label}
            </button>
          ))}
        </div>
        <span aria-live="polite" className="route-plot__detail">
          {active.detail}
        </span>
      </div>
    </div>
  );
}
