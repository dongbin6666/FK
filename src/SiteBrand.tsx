import { Icon } from './icons'

export function SiteBrand() {
  return (
    <a href="./" className="brand" aria-label="探方首页">
      <span className="brand-emblem"><Icon name="layers" size={28} /></span>
      <strong>探方</strong>
    </a>
  )
}
