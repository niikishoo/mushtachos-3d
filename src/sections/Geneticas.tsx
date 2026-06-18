const GENETICS = [
  { name: 'Machine Elf', tag: 'Alta potencia · Rápida' },
  { name: 'Hawaiian', tag: 'Abundante · Eufórica' },
  { name: 'Cambodian', tag: 'Resistente · Energizante' },
  { name: 'Albino', tag: 'Introspectiva · Única' },
]

export default function Geneticas() {
  return (
    <section className="section section-geneticas" id="geneticas">
      <span className="eyebrow">Genéticas disponibles</span>
      <h2 className="section-title">Elegí tu cepa</h2>
      <div className="card-grid">
        {GENETICS.map((g) => (
          <div className="card" key={g.name}>
            <h3 className="card-name">{g.name}</h3>
            <p className="card-tag">{g.tag}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
