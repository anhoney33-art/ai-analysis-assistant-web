import { Link, NavLink } from 'react-router-dom'
import logoMark from '../../assets/icons/logo-mark.svg'
import { Icon, type IconName } from '../Icon/Icon'
import styles from './Sidebar.module.css'

const NAV: { to: string; label: string; icon: IconName }[] = [
  // W-03 (승인됨): 홈(/)은 활성 항목 없음 — Figma light/AImain 기준
  { to: '/guide', label: '가이드', icon: 'book-open' },
  { to: '/chat', label: '채팅 목록', icon: 'message-square' },
  { to: '/search', label: '검색', icon: 'search' },
]

/** Figma Logo (3:723) */
export function Logo() {
  return (
    <span className={styles.logo}>
      <img src={logoMark} alt="" className={styles.logoMark} />
    </span>
  )
}

/** Figma Sidebar (3:732) — 76px, Logo + Ghost Small icon-only nav */
export function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <Link to="/" aria-label="홈" className={styles.logoLink}>
        <Logo />
      </Link>
      <nav className={styles.nav} aria-label="주 메뉴">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end
            aria-label={item.label}
            title={item.label}
            className={({ isActive }) => [styles.navItem, isActive && styles.active].filter(Boolean).join(' ')}
          >
            <Icon name={item.icon} />
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
