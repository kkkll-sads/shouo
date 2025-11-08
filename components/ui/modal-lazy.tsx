'use client'

import React, { Suspense, lazy } from 'react'
import { Modal } from '@/components/ui/modal'
import type { ModalConfig } from '@/components/types/modal'

interface ModalLazyProps extends Omit<ModalConfig, 'id'> {
  isOpen: boolean
  onClose: () => void
  /** 懒加载的内容组件 */
  contentComponent?: React.LazyExoticComponent<React.ComponentType<any>>
  /** 内容组件的 props */
  contentProps?: Record<string, any>
  /** 加载中的占位符 */
  loadingFallback?: React.ReactNode
}

/**
 * 性能优化的懒加载弹窗组件
 * 
 * 特性：
 * - 支持代码分割和懒加载
 * - 只在弹窗打开时加载内容
 * - 减少初始包大小
 * - 提高首屏加载速度
 */
export const ModalLazy = React.memo(function ModalLazy({
  isOpen,
  onClose,
  title,
  content,
  contentComponent: ContentComponent,
  contentProps = {},
  loadingFallback,
  ...props
}: ModalLazyProps) {
  // 如果弹窗未打开，不渲染任何内容
  if (!isOpen) return null

  // 确定要渲染的内容
  const renderContent = () => {
    if (ContentComponent) {
      return (
        <Suspense fallback={loadingFallback || <div className="p-4 text-center">加载中...</div>}>
          <ContentComponent {...contentProps} />
        </Suspense>
      )
    }
    return content
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      content={renderContent()}
      {...props}
    />
  )
})

ModalLazy.displayName = 'ModalLazy'

/**
 * 创建懒加载弹窗的工厂函数
 * 
 * 用法：
 * const LazyAnnouncementModal = createLazyModal(
 *   () => import('@/components/announcement-content').then(m => ({ default: m.AnnouncementContent }))
 * )
 */
export function createLazyModal(
  importFn: () => Promise<{ default: React.ComponentType<any> }>
) {
  const LazyComponent = lazy(importFn)

  return function LazyModal(props: Omit<ModalLazyProps, 'contentComponent'>) {
    return (
      <ModalLazy
        {...props}
        contentComponent={LazyComponent}
      />
    )
  }
}

