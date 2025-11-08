import { useState, useCallback } from 'react'
import type { ModalConfig } from '@/components/types/modal'

/**
 * 弹窗管理 Hook
 * 
 * 用法：
 * const { isOpen, open, close, config } = useModal()
 * 
 * // 打开弹窗
 * open({
 *   id: 'my-modal',
 *   title: '标题',
 *   content: <div>内容</div>,
 * })
 * 
 * // 关闭弹窗
 * close()
 */
export function useModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [config, setConfig] = useState<ModalConfig | null>(null)

  const open = useCallback((modalConfig: ModalConfig) => {
    setConfig(modalConfig)
    setIsOpen(true)
    modalConfig.onOpen?.()
  }, [])

  const close = useCallback(() => {
    setIsOpen(false)
    config?.onClose?.()
  }, [config])

  const update = useCallback((updates: Partial<ModalConfig>) => {
    setConfig((prev) => (prev ? { ...prev, ...updates } : null))
  }, [])

  return {
    isOpen,
    open,
    close,
    update,
    config,
  }
}

/**
 * 多弹窗管理 Hook
 * 
 * 用法：
 * const { modals, open, close, closeAll } = useModals()
 * 
 * // 打开多个弹窗
 * open('modal1', { title: '弹窗1', content: <div>内容1</div> })
 * open('modal2', { title: '弹窗2', content: <div>内容2</div> })
 * 
 * // 关闭特定弹窗
 * close('modal1')
 * 
 * // 关闭所有弹窗
 * closeAll()
 */
export function useModals() {
  const [modals, setModals] = useState<Map<string, ModalConfig>>(new Map())

  const open = useCallback((id: string, config: Omit<ModalConfig, 'id'>) => {
    setModals((prev) => {
      const newModals = new Map(prev)
      newModals.set(id, { ...config, id })
      return newModals
    })
  }, [])

  const close = useCallback((id: string) => {
    setModals((prev) => {
      const newModals = new Map(prev)
      const config = newModals.get(id)
      config?.onClose?.()
      newModals.delete(id)
      return newModals
    })
  }, [])

  const closeAll = useCallback(() => {
    setModals((prev) => {
      prev.forEach((config) => {
        config.onClose?.()
      })
      return new Map()
    })
  }, [])

  const update = useCallback((id: string, updates: Partial<ModalConfig>) => {
    setModals((prev) => {
      const newModals = new Map(prev)
      const config = newModals.get(id)
      if (config) {
        newModals.set(id, { ...config, ...updates })
      }
      return newModals
    })
  }, [])

  return {
    modals,
    open,
    close,
    closeAll,
    update,
  }
}

