import { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import { EngineStatus } from '../components/EngineStatus/EngineStatus'
import { Sidebar } from '../components/Sidebar/Sidebar'
import { ThemeToggle, type Theme } from '../components/ThemeToggle/ThemeToggle'
import styles from './AppLayout.module.css'

const THEME_KEY = 'theme'

function readTheme(): Theme {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}

export function AppLayout() {
  const [theme, setTheme] = useState<Theme>(readTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem(THEME_KEY, theme)
    } catch {
      /* 저장 불가 환경 무시 */
    }
  }, [theme])

  return (
    <div className={styles.app}>
      <Sidebar />
      <div className={styles.systemControls}>
        <EngineStatus connected />
        <ThemeToggle theme={theme} onChange={setTheme} />
      </div>
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}

/** 화면 하단 고지 문구 */
export function Disclaimer() {
  return <p className={`t-label-s ${styles.disclaimer}`}>AI가 부정확한 정보를 제공할 수 있습니다.</p>
}
