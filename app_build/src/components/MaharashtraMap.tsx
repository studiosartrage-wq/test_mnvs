import { districtData, mapLabelCities } from '../data/mockData';
import {
  maharashtraPath,
  maharashtraViewBox,
  mapColourScale,
  getDotColour,
  getDotRadius,
} from '../data/maharashtraSVG';

export default function MaharashtraMap() {
  return (
    <div className="admin__map-container">
      <svg
        viewBox={maharashtraViewBox}
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto' }}
      >
        {/* Maharashtra outline */}
        <path
          d={maharashtraPath}
          fill="#2A2A2A"
          stroke="#444"
          strokeWidth="1.5"
        />

        {/* District dots */}
        {districtData.map((district) => {
          const { color, glow } = getDotColour(district.registrations);
          const radius = getDotRadius(district.registrations);
          const cx = (district.x / 100) * 500;
          const cy = (district.y / 100) * 400;
          const showLabel = mapLabelCities.includes(district.name);
          const isMumbai = district.name === 'Mumbai';

          return (
            <g key={district.name}>
              {/* Glow effect for high-density */}
              {glow && (
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius + 6}
                  fill="none"
                  stroke={color}
                  strokeWidth="2"
                  opacity="0.3"
                >
                  <animate
                    attributeName="r"
                    values={`${radius + 4};${radius + 12};${radius + 4}`}
                    dur="2s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.4;0.1;0.4"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}

              {/* Extra glow ring for Mumbai */}
              {isMumbai && (
                <circle
                  cx={cx}
                  cy={cy}
                  r={radius + 14}
                  fill="none"
                  stroke="#FF6B00"
                  strokeWidth="1"
                  opacity="0.2"
                >
                  <animate
                    attributeName="r"
                    values={`${radius + 10};${radius + 22};${radius + 10}`}
                    dur="3s"
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0.3;0.05;0.3"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </circle>
              )}

              {/* Main dot */}
              <circle
                cx={cx}
                cy={cy}
                r={isMumbai ? radius + 2 : radius}
                fill={color}
                stroke={isMumbai ? '#FFD700' : 'rgba(255,255,255,0.2)'}
                strokeWidth={isMumbai ? 2 : 1}
                style={{
                  filter: glow ? `drop-shadow(0 0 6px ${color})` : undefined,
                  cursor: 'pointer',
                }}
              >
                <title>
                  {district.name}: {district.registrations.toLocaleString()} registrations
                </title>
              </circle>

              {/* City label */}
              {showLabel && (
                <text
                  x={cx}
                  y={cy - radius - 5}
                  textAnchor="middle"
                  fill="#E0E0E0"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                  style={{ pointerEvents: 'none' }}
                >
                  {district.name}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Colour Legend */}
      <div className="admin__map-legend">
        {mapColourScale.map((tier) => (
          <div key={tier.label} className="admin__map-legend-item">
            <div
              className="admin__map-legend-dot"
              style={{
                backgroundColor: tier.color,
                boxShadow: tier.glow ? `0 0 8px ${tier.color}` : undefined,
              }}
            />
            <span>{tier.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
