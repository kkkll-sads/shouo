'use client'

import React from 'react'
import { Button } from '@/components/ui/button'
import type { AnnouncementContent as AnnouncementContentType } from '@/components/types/modal'

interface AnnouncementContentProps {
  data: AnnouncementContentType
  onClose?: () => void
}

/**
 * 公告内容组件 - 重构版本
 * 简洁清晰的双端显示
 */
export const AnnouncementContent = React.memo(function AnnouncementContent({
  data,
  onClose,
}: AnnouncementContentProps) {
  return (
    <div className="space-y-3 sm:space-y-4">
      {/* 副标题 */}
      <div className="bg-orange-50 p-3 sm:p-4 rounded">
        <h3 className="font-bold text-base sm:text-lg md:text-xl text-orange-900 leading-relaxed break-words">
          {data.subtitle}
        </h3>
      </div>

      {/* 前言部分 */}
      {data.preamble && (
        <div className="text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words">
          {data.preamble}
        </div>
      )}

      {/* 主要内容 */}
      <div className="space-y-2 sm:space-y-3">
        {data.sections.map((section, index) => (
          <AnnouncementSection key={index} section={section} />
        ))}
      </div>

      {/* 操作按钮 */}
      {data.actionButton && (
        <div className="flex justify-center pt-2 sm:pt-3">
          <Button
            onClick={data.actionButton.onClick || onClose}
            className="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white px-6 sm:px-8 py-2 sm:py-2.5 text-sm sm:text-base rounded font-bold shadow transition-all duration-200"
          >
            {data.actionButton.text}
          </Button>
        </div>
      )}
    </div>
  )
})

AnnouncementContent.displayName = 'AnnouncementContent'

/**
 * 公告章节组件 - 重构版本
 */
const AnnouncementSection = React.memo(function AnnouncementSection({
  section,
}: {
  section: any
}) {
  const hasNumber = section.number && section.number !== ''

  return (
    <div className="bg-white p-3 sm:p-4 rounded">
      {/* 章节标题 */}
      <div className={`flex gap-2 sm:gap-3 mb-2 sm:mb-3 ${hasNumber ? '' : ''}`}>
        {hasNumber && (
          <span className="flex-shrink-0 flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 bg-orange-500 text-white rounded-full text-xs sm:text-sm font-bold flex-none">
            {section.number}
          </span>
        )}
        <h4 className={`font-bold text-base sm:text-lg md:text-xl text-gray-900 flex-1 break-words ${hasNumber ? '' : ''}`}>
          {section.title}
        </h4>
      </div>

      {/* 如果有内容描述 */}
      {section.content && (
        <p className={`text-gray-700 leading-relaxed text-sm sm:text-base mb-2 sm:mb-3 break-words ${hasNumber ? 'ml-9 sm:ml-11' : ''}`}>
          {section.content}
        </p>
      )}

      {/* 如果有子项目 */}
      {section.items && section.items.length > 0 && (
        <div className={`space-y-2 sm:space-y-3 ${hasNumber ? 'ml-9 sm:ml-11' : ''}`}>
          {section.items.map((item: any, index: number) => (
            <AnnouncementItem key={index} item={item} hideNumber={true} />
          ))}
        </div>
      )}
    </div>
  )
})

AnnouncementSection.displayName = 'AnnouncementSection'

/**
 * 公告项目组件 - 重构版本
 */
const AnnouncementItem = React.memo(function AnnouncementItem({
  item,
  hideNumber = false,
}: {
  item: any
  hideNumber?: boolean
}) {
  return (
    <div className="flex gap-2 sm:gap-3">
      {!hideNumber && (
        <span className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold flex-none">
          {item.number}
        </span>
      )}
      <div className="flex-1 min-w-0">
        <p className="font-bold text-gray-900 text-base sm:text-lg mb-1 break-words">{item.title}</p>
        <p className="text-gray-700 leading-relaxed text-sm sm:text-base mb-2 break-words">{item.description}</p>
        {item.action && (
          item.action.href ? (
            <a
              href={item.action.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-orange-500 text-white rounded hover:bg-orange-600 active:bg-orange-700 transition-colors duration-200 font-semibold text-sm sm:text-base"
            >
              {item.action.text}
            </a>
          ) : (
            <button
              type="button"
              onClick={item.action.onClick}
              className="inline-block px-3 sm:px-4 py-1.5 sm:py-2 bg-orange-500 text-white rounded hover:bg-orange-600 active:bg-orange-700 transition-colors duration-200 font-semibold text-sm sm:text-base"
            >
              {item.action.text}
            </button>
          )
        )}
      </div>
    </div>
  )
})

AnnouncementItem.displayName = 'AnnouncementItem'

