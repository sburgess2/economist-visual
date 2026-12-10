import * as d3 from "d3"

export function Barplot({ data, width, height }) {
  const xScale = d3.scaleLinear()
    .domain([0, 55])
    .range([0, width]);

  const yScale = d3.scaleBand()
    .domain(data.map((d) => d.infection))
    .range([20, height - 10])
    .padding(0.3);

  const top = yScale(data[0].infection)
  const bottom = yScale(data[data.length - 1].infection) + yScale.bandwidth()

  return (
    <svg width={width} height={height} style={{ overflow: "visible" }}>
      {xScale.ticks(10).map((x) => (
        <g key={x}>
          <line
            x1={xScale(x)}
            y1={top}
            x2={xScale(x)}
            y2={bottom}
            stroke="#e0e0e0"
            strokeWidth={1}
            shapeRendering="crispEdges"
          />
          <text
            x={xScale(x)}
            y={top - 8}
            textAnchor="middle"
            fontSize={12}
            fill="#757575"
          >
            {x}
          </text>
        </g>
      ))}
      {data.map((d, i) => (
        <g key={i}>
          <rect
            x={0}
            y={yScale(d.infection)}
            width={xScale(d.value)}
            height={yScale.bandwidth()}
            fill="#076fa2"
          />
          <text
            x={d.value < 9 ? xScale(d.value) + 5 : xScale(d.value) - 5}
            y={yScale(d.infection) + yScale.bandwidth() / 2}
            fontStyle={d.italic ? "italic" : "normal"}
            dominantBaseline="middle"
            textAnchor={d.value < 9 ? "start" : "end"}
            fill={d.value < 9 ? "#076fa2" : "white"}
          >
            {d.infection}
          </text>
        </g>
      ))}
      <line x1={0} y1={top} x2={0} y2={bottom} stroke="black" />
    </svg>
  );
}
