import { data } from './data'
import { Barplot } from './Barplot'

export default function App() {
  return (
    <>
      <svg width={1000} height={19}>
        <line x1={0} y1={1} x2={1000} y2={1} stroke="#e5011c" strokeWidth={2} />
        <rect x={0} y={2} width={55} height={17} fill="#e5011c" />
      </svg>
      <h1>Escape artists</h1>
      <h2>Number of laboratory-acquired infections, 1970-2021</h2>
      <Barplot data={data} width={1000} height={500} />
      <p>Sources: Laboratory-Acquired Infection Database; American Biological Safety Association</p>
      <p>The Economist</p>
    </>
  )
}
