import palette from '../../../shared/colors.json'
export default function Breakdown({ products, categories, total }) {
  const colors = [
    palette.chartBlue,
    palette.chartSky,
    palette.chartOrange,
    palette.chartGreen,
    palette.chartPurple,
  ]
  const units = new Map()
  for (const p of products)
    units.set(p.categoryId, (units.get(p.categoryId) || 0) + p.quantity)
  const groups = categories
    .map((c) => ({ name: c.name, count: units.get(c.id) || 0 }))
    .filter((c) => c.count)
    .sort((a, b) => b.count - a.count)
  if (groups.length > 5)
    groups.push({
      name: 'Other categories',
      count: groups.splice(4).reduce((sum, c) => sum + c.count, 0),
    })
  const slices = groups.map(({ count }, i) => {
    const start =
      (groups.slice(0, i).reduce((sum, group) => sum + group.count, 0) * 100) /
      total
    const end = start + (count / total) * 100
    return colors[i] + ' ' + start + '% ' + end + '%'
  })
  return (
    <section className="breakdown">
      <h2>Inventory breakdown</h2>
      <p>Units by category</p>
      <div
        className="ring"
        style={{
          background: slices.length
            ? 'conic-gradient(' + slices.join(',') + ')'
            : palette.chartGrid,
        }}
      >
        <div>
          <strong>{total.toLocaleString('en-IN')}</strong>
          <small>Total units</small>
        </div>
      </div>
      {!total && <p>No stock available</p>}
      {groups.map(({ name, count }, i) => (
        <div className="level" key={i}>
          <b style={{ background: colors[i] }} />
          {name}
          <span>{Number(((count / total) * 100).toFixed(1))}%</span>
        </div>
      ))}
    </section>
  )
}
