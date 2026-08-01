export default function BadgePill({ label, color = 'blue' }) {
  const map = {
    blue:   'badge-blue',
    green:  'badge-green',
    yellow: 'badge-yellow',
    red:    'badge-red',
    purple: 'badge-purple',
  }
  const auto = label === 'Critical' ? 'red' : label === 'Moderate' ? 'yellow' : label === 'Good' ? 'green' : color
  return <span className={map[auto] || map.blue}>{label}</span>
}
