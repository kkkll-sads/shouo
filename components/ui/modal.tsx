'use client'

import React, { useEffect, useCallback, useRef } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { ModalConfig } from '@/components/types/modal'

// 滚动条美化样式
const scrollbarStyles = `
  .modal-scrollbar::-webkit-scrollbar {
    width: 6px;
  }

  .modal-scrollbar::-webkit-scrollbar-track {
    background: transparent;
  }

  .modal-scrollbar::-webkit-scrollbar-thumb {
    background: #FF8C00;
    border-radius: 3px;
    transition: background 0.3s ease;
  }

  .modal-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #FF7700;
  }
`

interface ModalProps extends Omit<ModalConfig, 'id'> {
  isOpen: boolean
  onClose: () => void
}

/**
 * 通用弹窗组件
 * 提供基础的弹窗功能，包括动画、可访问性、键盘导航等
 */
export const Modal = React.memo(function Modal({
  isOpen,
  onClose,
  title,
  content,
  showCloseButton = true,
  showOverlay = true,
  closeOnOverlayClick = true,
  animated = true,
  maxWidth = 'max-w-3xl',
  className,
  titleClassName,
  contentClassName,
  autoCloseTime = 0,
  onOpen,
}: ModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const previousActiveElement = useRef<HTMLElement | null>(null)

  // 注入滚动条样式
  useEffect(() => {
    if (!isOpen) return

    // 检查样式是否已存在
    if (!document.getElementById('modal-scrollbar-styles')) {
      const styleElement = document.createElement('style')
      styleElement.id = 'modal-scrollbar-styles'
      styleElement.textContent = scrollbarStyles
      document.head.appendChild(styleElement)
    }
  }, [isOpen])

  // 处理自动关闭
  useEffect(() => {
    if (!isOpen || autoCloseTime <= 0) return

    const timer = setTimeout(onClose, autoCloseTime)
    return () => clearTimeout(timer)
  }, [isOpen, autoCloseTime, onClose])

  // 处理焦点管理和键盘事件
  useEffect(() => {
    if (!isOpen) return

    // 保存之前的焦点元素
    previousActiveElement.current = document.activeElement as HTMLElement

    // 调用打开回调
    onOpen?.()

    // 处理 ESC 键关闭
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    // 防止背景滚动
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
      // 恢复焦点
      previousActiveElement.current?.focus()
    }
  }, [isOpen, onClose, onOpen])

  // 处理遮罩点击
  const handleOverlayClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (closeOnOverlayClick && e.target === e.currentTarget) {
        onClose()
      }
    },
    [closeOnOverlayClick, onClose]
  )

  if (!isOpen) return null

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 flex items-center justify-center p-4',
        showOverlay && 'bg-black/60 backdrop-blur-sm',
        animated && 'animate-overlay-in'
      )}
      onClick={handleOverlayClick}
      role="presentation"
    >
      <div
        ref={modalRef}
        className={cn(
          'relative w-full rounded-lg sm:rounded-xl md:rounded-2xl shadow-lg sm:shadow-xl md:shadow-2xl bg-white',
          maxWidth,
          'max-h-[85vh] sm:max-h-[88vh] md:max-h-[90vh] overflow-y-auto modal-scrollbar',
          animated && 'animate-modal-in',
          className
        )}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
      >
        {/* 标题栏 */}
        <div className={cn(
          'sticky top-0 bg-orange-500 px-4 sm:px-6 md:px-8 py-4 sm:py-5 md:py-6 lg:py-7 rounded-t-2xl flex items-center justify-between',
          titleClassName
        )}>
          <h2
            id="modal-title"
            className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white flex-1 text-center"
          >
            {title}
          </h2>
          {showCloseButton && (
            <button
              onClick={onClose}
              className="absolute right-3 sm:right-4 md:right-5 lg:right-6 top-3 sm:top-4 md:top-5 lg:top-6 text-white hover:bg-white/20 active:bg-white/30 rounded-full p-1.5 sm:p-2 md:p-2.5 lg:p-3 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 flex-shrink-0"
              aria-label="关闭弹窗"
              type="button"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8" />
            </button>
          )}
        </div>

        {/* 内容区域 */}
        <div
          id="modal-description"
          className={cn('p-4 sm:p-6 md:p-8 lg:p-10', contentClassName)}
          role="region"
          aria-live="polite"
        >
          {content}
        </div>
      </div>
    </div>
  )
})

Modal.displayName = 'Modal'

