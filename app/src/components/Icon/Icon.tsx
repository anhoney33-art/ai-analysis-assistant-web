import activity from '../../assets/icons/activity.svg'
import arrowRight from '../../assets/icons/arrow-right.svg'
import arrowRightInverse from '../../assets/icons/arrow-right-inverse.svg'
import bookOpen from '../../assets/icons/book-open.svg'
import chevronDown from '../../assets/icons/chevron-down.svg'
import circlePlus from '../../assets/icons/circle-plus.svg'
import fileText from '../../assets/icons/file-text.svg'
import image from '../../assets/icons/image.svg'
import layers from '../../assets/icons/layers.svg'
import messageSquare from '../../assets/icons/message-square.svg'
import refreshCw from '../../assets/icons/refresh-cw.svg'
import search from '../../assets/icons/search.svg'
import searchInverse from '../../assets/icons/search-inverse.svg'
import shieldCheck from '../../assets/icons/shield-check.svg'
import trendingUp from '../../assets/icons/trending-up.svg'

/** Figma Icon/* 심볼 (14x14, stroke 1). `-inverse` 는 브랜드 배경 위 흰색 버전 */
const ICONS = {
  activity,
  'arrow-right': arrowRight,
  'arrow-right-inverse': arrowRightInverse,
  'book-open': bookOpen,
  'chevron-down': chevronDown,
  'circle-plus': circlePlus,
  'file-text': fileText,
  image,
  layers,
  'message-square': messageSquare,
  'refresh-cw': refreshCw,
  search,
  'search-inverse': searchInverse,
  'shield-check': shieldCheck,
  'trending-up': trendingUp,
} as const

export type IconName = keyof typeof ICONS

type IconProps = {
  name: IconName
  size?: number
  className?: string
}

export function Icon({ name, size = 14, className }: IconProps) {
  return (
    <img
      src={ICONS[name]}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className={className}
      style={{ flexShrink: 0 }}
    />
  )
}
