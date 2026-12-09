import { useState } from 'react'
import * as d3 from "d3"

const width = 1000;
const height = 500;

const data = [
  {infection: "Brucella", value: 54, italic: true},
  {infection: "Vaccinia", value: 18},
  {infection: "Salmonella", value: 17, italic: true},
  {infection: "Tuberculosis", value: 15},
  {infection: "E. coli", value: 11, italic: true},
  {infection: "Ebola", value: 9},
  {infection: "Dengue", value: 7},
  {infection: "Tularemia", value: 7},
  {infection: "Hantavirus", value: 6},
]

const xPositions = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

export default function App() {
  const xScale = d3.scaleLinear()
  .domain([0, 100])
  .range([0, width]);

  const yScale = d3.scaleBand()
    .domain(data.map((d) => d.infection))
    .range([10, height-50])
    .padding(0.3);

  return (
    <>
    <svg width={width} height={3 + yScale.bandwidth()/2}>
      <line x1="0" y1="2" x2={width} y2={2} stroke="#e5011c"/>
      <rect x="0" y="2" width={xScale(4)} height={yScale.bandwidth()/2} fill="#e5011c" />
    </svg>
    <h1 style={{ textAlign: "left", fontSize: 28, color: "#121212", margin: "8px 0 4px" }}>
      Escape artists
      </h1>
      <h2 style={{ textAlign: "left", fontSize: 18, color: "#333333"}}>
    Number of laboratory-acquired infections, 1970-2021
    </h2>
    <svg width={width} height={height}>
      {xPositions.map((x) => (
        <g key={x}>
        <line
          x1={xScale(x)}
          y1={yScale(data[0].infection)}
          x2={xScale(x)}
          y2={yScale(data[data.length - 1].infection) + yScale.bandwidth()}
          stroke="#e0e0e0"
          strokeWidth={1}
          shapeRendering="crispEdges"
        />
        <text
        x={xScale(x)}
        y={yScale(data[0].infection) -8}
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
    <line x1={0} y1={0} x2={0} y2={height-50} stroke="black" />
    <text 
    x={d.value < 9 ? xScale(d.value) + 5 : xScale(d.value) - 5 } 
    y={yScale(d.infection)+ yScale.bandwidth() / 2} 
    fontStyle={d.italic ? "italic" : "normal"}
    dominantBaseline='middle'
    textAnchor={d.value < 9? "start" : "end"}
    fill={d.value < 9 ? "#076fa2": "white"}
      >
      {d.infection}
    </text>
    </g>
         ))}
       <text x={0} y={height-25} fontSize={12} fill="#757575">
       <tspan x={0} dy={0}>Sources: Laboratory-Acquired Infection Database; American Biological Safety Association</tspan>
       <tspan x={0} dy={22}>The Economist</tspan>
    </text>
      </svg>
      </>
      );
    }