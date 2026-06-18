const STEPS = [
  {
    n: '01',
    title: 'Mezcla y humedecé',
    text: 'Mezclá el sustrato inoculado con agua siguiendo las instrucciones del kit. Sin equipos, sin laboratorio.',
  },
  {
    n: '02',
    title: 'Esperá la colonización',
    text: 'El micelio trabaja en oscuridad y temperatura estable. De 7 a 14 días según la genética.',
  },
  {
    n: '03',
    title: 'Cosechá',
    text: 'Cuando los velos comienzan a abrirse, tu primera cosecha está lista. Repetible hasta 4 veces.',
  },
]

export default function Como() {
  return (
    <section className="section section-como" id="como">
      <span className="eyebrow">El proceso</span>
      <h2 className="section-title">Cómo funciona</h2>
      <div className="steps-grid">
        {STEPS.map((s) => (
          <div className="step" key={s.n}>
            <span className="step-n">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
