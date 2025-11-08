import fs from 'fs/promises'
import path from 'path'
import { logger } from './logger'

const DATA_DIR = path.join(process.cwd(), 'data')
const SURVEY_DATA_FILE = path.join(DATA_DIR, 'user_survey.json')
const LOCK_FILE = path.join(DATA_DIR, 'user_survey.json.lock')

// 简单的文件锁实现
async function acquireLock(): Promise<() => Promise<void>> {
  const maxAttempts = 20
  const delay = 100

  for (let i = 0; i < maxAttempts; i++) {
    try {
      await fs.writeFile(LOCK_FILE, String(Date.now()), { flag: 'wx' })
      
      return async () => {
        try {
          await fs.unlink(LOCK_FILE)
        } catch (error) {
          logger.warn('释放锁文件失败', { error })
        }
      }
    } catch (error: any) {
      if (error.code === 'EEXIST') {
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
 * 读取所有调研数据
 */
export async function readSurveyData(): Promise<Record<string, any>> {
  try {
    await ensureDataDir()
    
    try {
      const content = await fs.readFile(SURVEY_DATA_FILE, 'utf-8')
      
      // 移除注释行
      const lines = content.split('\n')
      const jsonLines = lines.filter(line => {
        const trimmed = line.trim()
        return trimmed && !trimmed.startsWith('//')
      })
      const jsonContent = jsonLines.join('\n').trim()
      
      if (!jsonContent) {
        logger.warn('调研数据文件为空')
        return {}
      }
      
      return JSON.parse(jsonContent)
    } catch (error: any) {
      if (error.code === 'ENOENT') {
        logger.info('调研数据文件不存在，正在创建')
        await fs.writeFile(SURVEY_DATA_FILE, JSON.stringify({}, null, 2))
        return {}
      }
      
      logger.error('读取调研数据失败', { error: error.message })
      
      // 备份损坏的文件
      const backupPath = SURVEY_DATA_FILE + '.backup.' + Date.now()
      try {
        await fs.copyFile(SURVEY_DATA_FILE, backupPath)
        logger.info('已备份损坏的文件', { backupPath })
      } catch (backupError) {
        logger.error('备份文件失败', { error: backupError })
      }
      
      await fs.writeFile(SURVEY_DATA_FILE, JSON.stringify({}, null, 2))
      logger.info('已创建新的空文件')
      return {}
    }
  } catch (error) {
    logger.error('读取调研数据异常', { error })
    throw error
  }
}

/**
 * 保存调研数据（带文件锁，线程安全）
 */
export async function saveSurveyData(surveyId: string, data: any): Promise<void> {
  const release = await acquireLock()
  
  try {
    await ensureDataDir()
    
    const existing = await readSurveyData()
    
    // 保存调研数据
    existing[surveyId] = {
      ...data,
      createdAt: data.submittedAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    // 保存为JSON文件
    await fs.writeFile(SURVEY_DATA_FILE, JSON.stringify(existing, null, 2), 'utf-8')
    
    logger.info('调研数据已保存', { surveyId, totalSurveys: Object.keys(existing).length })
  } catch (error) {
    logger.error('保存调研数据失败', { error, surveyId })
    throw error
  } finally {
    await release()
  }
}

