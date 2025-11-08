/**
 * 弹窗类型定义
 */

export interface ModalConfig {
  /** 弹窗唯一标识 */
  id: string
  /** 弹窗标题 */
  title: string
  /** 弹窗内容 */
  content: React.ReactNode
  /** 是否显示关闭按钮 */
  showCloseButton?: boolean
  /** 是否显示遮罩 */
  showOverlay?: boolean
  /** 遮罩是否可关闭 */
  closeOnOverlayClick?: boolean
  /** 是否显示动画 */
  animated?: boolean
  /** 最大宽度 */
  maxWidth?: string
  /** 自定义类名 */
  className?: string
  /** 标题类名 */
  titleClassName?: string
  /** 内容类名 */
  contentClassName?: string
  /** 是否记住关闭状态 */
  rememberClosed?: boolean
  /** 自动关闭时间（毫秒），0 表示不自动关闭 */
  autoCloseTime?: number
  /** 关闭回调 */
  onClose?: () => void
  /** 打开回调 */
  onOpen?: () => void
}

export interface AnnouncementContent {
  title: string
  subtitle: string
  preamble?: string
  sections: AnnouncementSection[]
  actionButton?: {
    text: string
    onClick?: () => void
  }
}

export interface AnnouncementSection {
  number: string | number
  title: string
  content?: React.ReactNode
  items?: AnnouncementItem[]
}

export interface AnnouncementItem {
  number: number
  title: string
  description: string
  action?: {
    text: string
    href?: string
    onClick?: () => void
  }
}

