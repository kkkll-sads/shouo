#!/usr/bin/env node

/**
 * 脚本：解析 shop_details.csv 并生成 shopData.ts
 * 用法：node scripts/parse-shop-csv.js
 */

const fs = require('fs');
const path = require('path');

// 读取 CSV 文件
const csvPath = path.join(__dirname, '../shop_details.csv');
const csvContent = fs.readFileSync(csvPath, 'utf-8');

// 解析 CSV
const lines = csvContent.trim().split('\n');
const headers = lines[0].split(',');

// 创建列索引映射
const headerMap = {};
headers.forEach((header, index) => {
  headerMap[header.trim()] = index;
});

// 解析数据行
const shopMap = {};
const seen = new Set();

for (let i = 1; i < lines.length; i++) {
  const line = lines[i];
  if (!line.trim()) continue;

  // 简单的 CSV 解析（处理逗号分隔）
  const values = line.split(',');
  
  const shop_id_raw = values[headerMap['shop_id']];
  
  // 跳过无效的 shop_id（空值、null、undefined）
  if (!shop_id_raw || (typeof shop_id_raw === 'string' && shop_id_raw.trim() === '')) {
    continue;
  }
  
  const shop_id = parseInt(shop_id_raw);
  
  // 跳过无效的 shop_id（NaN 或 无效数字）
  if (isNaN(shop_id) || shop_id <= 0) {
    continue;
  }
  
  // 跳过重复的 shop_id
  if (seen.has(shop_id)) continue;
  seen.add(shop_id);

  const shop = {
    shop_id,
    shop_name: values[headerMap['shopname']] || '',
    mobile: values[headerMap['mobile']] || '',
    avatar: values[headerMap['avatar']] || '',
    tag_id: (() => {
      const val = values[headerMap['tag_id']];
      if (!val || (typeof val === 'string' && val.trim() === '') || val === 'null') return null;
      const parsed = parseInt(val);
      return isNaN(parsed) ? null : parsed;
    })(),
    address: values[headerMap['address']] || '',
    lng: (() => {
      const val = values[headerMap['lng']];
      if (!val || (typeof val === 'string' && val.trim() === '') || val === 'null') return null;
      const parsed = parseFloat(val);
      return isNaN(parsed) ? null : parsed;
    })(),
    lat: (() => {
      const val = values[headerMap['lat']];
      if (!val || (typeof val === 'string' && val.trim() === '') || val === 'null') return null;
      const parsed = parseFloat(val);
      return isNaN(parsed) ? null : parsed;
    })(),
    operating_status: (() => {
      const val = values[headerMap['operating_status']];
      if (!val || (typeof val === 'string' && val.trim() === '') || val === 'null') return null;
      const parsed = parseInt(val);
      return isNaN(parsed) ? null : parsed;
    })(),
    operating_time: values[headerMap['operating_time']] || '',
    cashorderrate: values[headerMap['cashorderrate']] || '',
    cashorderrate_name: values[headerMap['cashorderrate_name']] || '',
    cashorderrate_value: values[headerMap['cashorderrate_value']] || '',
    score: (() => {
      const val = values[headerMap['score']];
      if (!val || (typeof val === 'string' && val.trim() === '') || val === 'null') return null;
      const parsed = parseFloat(val);
      return isNaN(parsed) ? null : parsed;
    })(),
    comment_count: (() => {
      const val = values[headerMap['comment_count']];
      if (!val || (typeof val === 'string' && val.trim() === '') || val === 'null') return null;
      const parsed = parseInt(val);
      return isNaN(parsed) ? null : parsed;
    })(),
    yingye_merge_image: values[headerMap['yingye_merge_image']] || '',
    environment_images: values[headerMap['environment_images']] || ''
  };

  shopMap[shop_id.toString()] = shop;
}

// 生成 TypeScript 文件
const tsContent = `// 自动生成的商店数据文件
// 生成时间: ${new Date().toISOString()}
// 来源: shop_details.csv

export interface ShopData {
  shop_id: number
  shop_name: string
  mobile: string
  address: string
  lng: number | null
  lat: number | null
  operating_status: number | null
  operating_time: string
  score: number | null
  comment_count: number | null
  avatar: string
  yingye_merge_image: string
  environment_images: string
  tag_id: number | null
  cashorderrate: string
  cashorderrate_name: string
  cashorderrate_value: string
  distance?: number
}

export const shopData: Record<string, ShopData> = ${JSON.stringify(shopMap, null, 2)}

// 根据商店名称查找商店（模糊搜索）
export function findShopByName(shopName: string): ShopData | null {
  const searchName = shopName.toLowerCase().trim()
  if (!searchName) return null
  
  for (const shop of Object.values(shopData)) {
    if (shop.shop_name.toLowerCase().includes(searchName)) {
      return shop
    }
  }
  return null
}

// 获取所有匹配的商店（模糊搜索）
export function searchShops(keyword: string): ShopData[] {
  const searchKeyword = keyword.toLowerCase().trim()
  if (!searchKeyword) return []
  
  const results: ShopData[] = []
  const seen = new Set<number>()
  
  for (const shop of Object.values(shopData)) {
    if (!seen.has(shop.shop_id) && shop.shop_name.toLowerCase().includes(searchKeyword)) {
      results.push(shop)
      seen.add(shop.shop_id)
    }
  }
  
  return results
}
`;

// 写入文件
const outputPath = path.join(__dirname, '../lib/shopData.ts');
const outputDir = path.dirname(outputPath);

// 确保目录存在
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(outputPath, tsContent, 'utf-8');

console.log('✅ 成功生成商店数据文件');
console.log(`📁 输出路径: ${outputPath}`);
console.log(`📊 商店数量: ${Object.keys(shopMap).length}`);
console.log(`🔍 商店 ID: ${Object.keys(shopMap).join(', ')}`);

