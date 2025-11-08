import fs from 'fs/promises'
import path from 'path'
import { logger } from './logger'

const DATA_DIR = path.join(process.cwd(), 'data')
const USER_DATA_FILE = path.join(DATA_DIR, 'user_data.json')
const LOCK_FILE = path.join(DATA_DIR, 'user_data.json.lock')

// 简单的文件锁实现（使用文件存在性检查）
async function acquireLock(): Promise<() => Promise<void>> {
  const maxAttempts = 20
  const delay = 100 // 100ms

  for (let i = 0; i < maxAttempts; i++) {
    try {
      // 尝试创建锁文件
      await fs.writeFile(LOCK_FILE, String(Date.now()), { flag: 'wx' })
      
      // 返回释放锁的函数
      return async () => {
        try {
          await fs.unlink(LOCK_FILE)
        } catch (error) {
          logger.warn('释放锁文件失败', { error })
        }
      }
    } catch (error: any) {
      if (error.code === 'EEXIST') {
        // 锁被占用，等待后重试
        await new Promise(resolve => setTimeout(resolve, delay))
        continue
      }
      throw error
    }
  }

  throw new Error('无法获取文件锁，操作超时')
}

/**
 * 确保数据目录存在
 */
async function ensureDataDir(): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true })
  } catch (error) {
    logger.error('创建数据目录失败', { error, path: DATA_DIR })
    throw error
  }
}

/**
 * 读取用户数据（异步，线程安全）
 */
export async function readUserData(): Promise<Record<string, any>> {
  try {
    await ensureDataDir()
    
    try {
      const content = await fs.readFile(USER_DATA_FILE, 'utf-8')
      
      // 移除注释行（以 // 开头的行）
      const lines = content.split('\n')
      const jsonLines = lines.filter(line => {
        const trimmed = line.trim()
        return trimmed && !trimmed.startsWith('//')
      })
      const jsonContent = jsonLines.join('\n').trim()
      
      if (!jsonContent) {
        logger.warn('用户数据文件为空')
        return {}
      }
      
      return JSON.parse(jsonContent)
    } catch (error: any) {
      if (error.code === 'ENOENT') {
        // 文件不存在，创建空文件
        logger.info('用户数据文件不存在，正在创建')
        await fs.writeFile(USER_DATA_FILE, JSON.stringify({}, null, 2))
        return {}
      }
      
      // JSON 解析错误，尝试恢复
      logger.error('读取用户数据失败', { error: error.message })
      
      // 备份损坏的文件
      const backupPath = USER_DATA_FILE + '.backup.' + Date.now()
      try {
        await fs.copyFile(USER_DATA_FILE, backupPath)
        logger.info('已备份损坏的文件', { backupPath })
      } catch (backupError) {
        logger.error('备份文件失败', { error: backupError })
      }
      
      // 创建新的空文件
      await fs.writeFile(USER_DATA_FILE, JSON.stringify({}, null, 2))
      logger.info('已创建新的空文件')
      return {}
    }
  } catch (error) {
    logger.error('读取用户数据异常', { error })
    throw error
  }
}

/**
 * 保存用户数据（带文件锁，线程安全）
 */
export async function saveUserData(userId: string, data: any): Promise<void> {
  const release = await acquireLock()
  
  try {
    await ensureDataDir()
    
    const existing = await readUserData()
    
    // 备份现有数据
    const backupData = JSON.parse(JSON.stringify(existing))
    
    // 更新用户数据（合并而不是覆盖）
    if (existing[userId]) {
      // 如果用户已存在，合并数据
      const oldUserData = existing[userId]
      existing[userId] = {
        ...oldUserData,
        ...data,
        loginHistory: [
          ...(oldUserData.loginHistory || []),
          {
            timestamp: new Date().toISOString(),
            data: data.all_data || data
          }
        ],
        lastUpdated: new Date().toISOString(),
        totalLogins: (oldUserData.totalLogins || 0) + 1
      }
      logger.debug('更新现有用户数据', { userId })
    } else {
      // 新用户，直接添加
      existing[userId] = {
        ...data,
        loginHistory: [
          {
            timestamp: new Date().toISOString(),
            data: data.all_data || data
          }
        ],
        lastUpdated: new Date().toISOString(),
        totalLogins: 1,
        firstLogin: new Date().toISOString()
      }
      logger.debug('添加新用户数据', { userId })
    }
    
    // 验证保存后不会丢失其他用户数据
    const existingUserIds = Object.keys(backupData)
    const finalUserIds = Object.keys(existing)
    
    if (existingUserIds.length > 0 && finalUserIds.length < existingUserIds.length) {
      logger.error('保存后用户数量减少', {
        before: existingUserIds.length,
        after: finalUserIds.length,
        missing: existingUserIds.filter(id => !finalUserIds.includes(id))
      })
      
      // 恢复备份并正确添加
      Object.assign(existing, backupData)
      existing[userId] = backupData[userId] ? {
        ...backupData[userId],
        ...data,
        loginHistory: [
          ...(backupData[userId].loginHistory || []),
          { timestamp: new Date().toISOString(), data: data.all_data || data }
        ],
        totalLogins: (backupData[userId].totalLogins || 0) + 1
      } : {
        ...data,
        loginHistory: [{ timestamp: new Date().toISOString(), data: data.all_data || data }],
        totalLogins: 1,
        firstLogin: new Date().toISOString()
      }
    }
    
    // 保存为JSON文件（不带注释）
    await fs.writeFile(USER_DATA_FILE, JSON.stringify(existing, null, 2), 'utf-8')
    
    logger.info('用户数据已保存', { userId, totalUsers: Object.keys(existing).length })
  } catch (error) {
    logger.error('保存用户数据失败', { error, userId })
    throw error
  } finally {
    await release()
  }
}

