/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PROFILE_CHART } from '@/data/vanvedaFarm';

const WIDTH = 640;
const HEIGHT = 340;
const PAD = { l: 48, r: 18, t: 18, b: 40 };

/**
 * Homepage chart for full months only. December in the export is eight days,
 * and drawing it makes the peak look like a drop.
 */
export default function ProfileThroughNovember() {
  const { points, ticks, axisMax } = PROFILE_CHART;
  const innerW = WIDTH - PAD.l - PAD.r;
  const innerH = HEIGHT - PAD.t - PAD.b;
  const xAt = (index: number) => PAD.l + (innerW * index) / (points.length - 1);
  const yAt = (share: number) => PAD.t + innerH * (1 - share);
  const coords = points.map((point, index) => [xAt(index), yAt(point.share)] as const);
  const line = coords
    .map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(' ');
  const baseline = yAt(0);
  const area = `${line} L${coords[coords.length - 1][0].toFixed(1)} ${baseline.toFixed(1)} L${coords[0][0].toFixed(1)} ${baseline.toFixed(1)} Z`;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label="Profile interactions by month, July to November 2026. The line is at zero through September, rises in October, and peaks in November."
      className="w-full h-auto"
    >
      <title>Profile interactions, July to November 2026</title>
      {ticks.map((tick) => {
        const y = yAt(tick / axisMax);
        return (
          <g key={tick}>
            <line x1={PAD.l} x2={WIDTH - PAD.r} y1={y} y2={y} stroke="#e2e8f0" strokeWidth="1" />
            <text
              x={PAD.l - 10}
              y={y + 4}
              textAnchor="end"
              fill="#64748b"
              fontSize="12"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >{tick}</text>
          </g>
        );
      })}
      <path d={area} fill="#0f766e" opacity="0.14" />
      <path d={line} fill="none" stroke="#0f766e" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
      {coords.map(([x, y], index) => (
        <circle key={points[index].month} cx={x} cy={y} r="5" fill="#ffffff" stroke="#0f766e" strokeWidth="2.5" />
      ))}
      {points.map((point, index) => (
        <text
          key={point.month}
          x={xAt(index)}
          y={HEIGHT - 14}
          textAnchor="middle"
          fill="#334155"
          fontSize="13"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >{point.month}</text>
      ))}
    </svg>
  );
}
