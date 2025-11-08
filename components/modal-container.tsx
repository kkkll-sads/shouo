'use client'

import React, { createContext, useContext, useCallback } from 'react'
import { Modal } from '@/components/ui/modal'
import { useModals } from '@/hooks/use-modal'
import type { ModalConfig } from '@/components/types/modal'

interface ModalContextType {
  open: (id: string, config: Omit<ModalConfig, 'id'>) => void
  close: (id: string) => void
  closeAll: () => void
  update: (id: string, updates: Partial<ModalConfig>) => void
}

const ModalContext = createContext<ModalContextType | undefined>(undefined)

/**
 * 弹窗容器提供者
 * 在应用根部使用此组件来启用全局弹窗管理
 */
export function ModalProvider({ children }: { children: React.ReactNode }) {
  const { modals, open, close, closeAll, update } = useModals()

  const contextValue: ModalContextType = {
    open,
    close,
    closeAll,
    update,
  }

  return (
    <ModalContext.Provider value={contextValue}>
      {children}
      {/* 渲染所有打开的弹窗 */}
      {Array.from(modals.entries()).map(([id, config]) => (
        <Modal
          key={id}
          isOpen={true}
          onClose={() => close(id)}
          {...config}
        />
      ))}
    </ModalContext.Provider>
  )
}

/**
 * 使用全局弹窗管理 Hook
 * 
 * 用法：
 * const { open, close } = useGlobalModal()
 * 
 * open('my-modal', {
 *   title: '标题',
 *   content: <div>内容</div>,
 * })
 */
export function useGlobalModal() {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error('useGlobalModal must be used within ModalProvider')
  }
  return context
}

