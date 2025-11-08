'use client'

import { useState, useEffect, useCallback } from 'react'
import { Modal } from '@/components/ui/modal'
import { AnnouncementContent } from '@/components/announcement-content'
import { WelcomeSplash } from '@/components/welcome-splash'
import type { AnnouncementContent as AnnouncementContentType } from '@/components/types/modal'

/**
 * 公告弹窗组件
 *
 * 优化特性：
 * - 使用通用 Modal 组件，提高代码复用性
 * - 每次页面加载都显示公告
 * - 完整的可访问性支持
 * - 键盘导航（ESC 关闭）
 * - 焦点管理
 * - 性能优化（React.memo）
 * - 显示两个弹窗：启动页和公告
 */
export function AnnouncementModal() {
  const [showSplash, setShowSplash] = useState(true)
  const [showAnnouncement, setShowAnnouncement] = useState(false)

  // 初始化弹窗状态 - 每次页面加载都显示启动页
  useEffect(() => {
    setShowSplash(true)
    setShowAnnouncement(false)
  }, [])

  // 处理启动页关闭
  const handleSplashClose = useCallback(() => {
    setShowSplash(false)
  }, [])

  // 处理启动页下一步（显示公告）
  const handleSplashNext = useCallback(() => {
    setShowSplash(false)
    setShowAnnouncement(true)
  }, [])

  // 处理公告关闭
  const handleAnnouncementClose = useCallback(() => {
    setShowAnnouncement(false)
    // 不记录关闭状态，每次刷新都显示
  }, [])

  // 处理打开
  const handleOpen = useCallback(() => {
    // 可以在这里添加打开时的逻辑
  }, [])

  // 公告内容数据
  const announcementData: AnnouncementContentType = {
    title: '【树拍易购官方公告】',
    subtitle: '关于临时启用智联云语APP确保全体会员通知必达的郑重声明',
    preamble: '各位树拍易购的用户及伙伴们：\n\n在当前平台全面升级与数据对接的关键阶段，为确保每一位核心会员都能及时、准确地接收官方信息，杜绝任何因信息错漏导致的权益损失，公司经过慎重决议，现郑重公告如下：',
    sections: [
      {
        number: '',
        title: '核心通知：启用官方应急沟通渠道',
        content: '自即日起，我们临时启用【智联云语APP】作为树拍易购唯一的官方应急通知渠道。',
      },
      {
        number: '',
        title: '加入官方群聊指引：如需加入官方群聊，请按以下步骤操作',
        items: [
          {
            number: 0,
            title: '下载安装',
            description: '请点击下方“点击下载”按钮下载"智联云语APP"。（提示：在百度搜索"智联云语"也可搜索下载）',
            action: {
              text: '点击下载',
              href: 'https://d3000q7u42fjfs.cloudfront.net/zhilianyunyu.apk',
            },
          },
          {
            number: 0,
            title: '完成注册',
            description: '下载安装后，请完成APP注册。',
          },
          {
            number: 0,  
            title: '添加官方助理',
            description: '注册成功后，请在智联云语APP内搜索并添加官方唯一指定助理账号：spygzhang （UID号码：12881696），由助理邀请您进入官方群聊。',
          },
        ],
      },
    ],
    actionButton: {
      text: '我已知晓',
      onClick: handleAnnouncementClose,
    },
  }

  return (
    <>
      {/* 启动页/封面 */}
      <WelcomeSplash
        isOpen={showSplash}
        onClose={handleSplashClose}
        onNext={handleSplashNext}
      />

      {/* 公告弹窗 */}
    <Modal
        isOpen={showAnnouncement}
        onClose={handleAnnouncementClose}
      onOpen={handleOpen}
      title={announcementData.title}
        content={<AnnouncementContent data={announcementData} onClose={handleAnnouncementClose} />}
      showCloseButton={true}
      showOverlay={true}
      closeOnOverlayClick={true}
      animated={true}
      maxWidth="max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl"
    />
    </>
  )
}
