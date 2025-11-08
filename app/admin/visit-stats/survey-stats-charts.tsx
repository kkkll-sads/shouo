'use client'

import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell, RadialBarChart, RadialBar } from 'recharts'

interface SurveyStats {
  surveys: {
    total: number
    today: number
    byUserType: Record<string, number>
    recent: Array<{
      surveyId: string
      userType: string
      submittedAt: string
      date: string
      time: string
      ip: string
    }>
  }
  opinions: {
    total: number
    today: number
    byUserType: Record<string, number>
    recent: Array<{
      opinionId: string
      userType: string
      submittedAt: string
      date: string
      time: string
      ip: string
      selectedDirectionsCount: number
    }>
  }
  trends?: {
    last7Days: Array<{
      date: string
      surveys: number
      opinions: number
    }>
  }
  directionStats?: {
    direction1: { count: number; name: string }
    direction2: { count: number; name: string }
    direction3: { count: number; name: string }
    direction4: { count: number; name: string }
  }
}

interface SurveyStatsChartsProps {
  surveyStats: SurveyStats
  onViewDetail: (id: string) => void
}

export function SurveyStatsCharts({ surveyStats, onViewDetail }: SurveyStatsChartsProps) {
  return (
    <>
      {/* 调研统计卡片 - 仪表盘视图 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* 用户调研统计仪表盘 */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">📋 用户调研仪表盘</h2>
          <div className="space-y-6">
            {/* 总提交数仪表盘 */}
            <div className="flex flex-col items-center">
              <ChartContainer config={{
                total: { label: '总提交数', color: '#9333ea' }
              }} className="h-[200px] w-full">
                <RadialBarChart 
                  innerRadius="60%" 
                  outerRadius="90%" 
                  data={[
                    { 
                      name: 'total', 
                      value: surveyStats.surveys.total, 
                      fill: '#9333ea' 
                    }
                  ]}
                  startAngle={180} 
                  endAngle={0}
                >
                  <RadialBar 
                    dataKey="value" 
                    cornerRadius={10} 
                    fill="#9333ea"
                    background={{ fill: '#f3e8ff' }}
                  />
                  <text 
                    x="50%" 
                    y="50%" 
                    textAnchor="middle" 
                    dominantBaseline="middle"
                    className="text-3xl font-bold fill-purple-600"
                  >
                    {surveyStats.surveys.total}
                  </text>
                  <text 
                    x="50%" 
                    y="60%" 
                    textAnchor="middle" 
                    dominantBaseline="middle"
                    className="text-sm fill-gray-600"
                  >
                    总提交数
                  </text>
                </RadialBarChart>
              </ChartContainer>
            </div>

            {/* 今日提交仪表盘 */}
            <div className="flex flex-col items-center">
              <ChartContainer config={{
                today: { label: '今日提交', color: '#a855f7' }
              }} className="h-[150px] w-full">
                <RadialBarChart 
                  innerRadius="70%" 
                  outerRadius="90%" 
                  data={[
                    { 
                      name: 'today', 
                      value: surveyStats.surveys.today, 
                      fill: '#a855f7' 
                    }
                  ]}
                  startAngle={180} 
                  endAngle={0}
                >
                  <RadialBar 
                    dataKey="value" 
                    cornerRadius={10} 
                    fill="#a855f7"
                    background={{ fill: '#f3e8ff' }}
                  />
                  <text 
                    x="50%" 
                    y="50%" 
                    textAnchor="middle" 
                    dominantBaseline="middle"
                    className="text-2xl font-bold fill-purple-500"
                  >
                    {surveyStats.surveys.today}
                  </text>
                  <text 
                    x="50%" 
                    y="65%" 
                    textAnchor="middle" 
                    dominantBaseline="middle"
                    className="text-xs fill-gray-600"
                  >
                    今日提交
                  </text>
                </RadialBarChart>
              </ChartContainer>
            </div>

            {/* 用户类型分布 */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm font-medium text-gray-700 mb-3 text-center">用户类型分布</p>
              <div className="space-y-3">
                <div className="relative">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">👤 消费者</span>
                    <span className="text-sm font-semibold text-gray-800">
                      {surveyStats.surveys.byUserType.consumer || 0}
                      <span className="text-xs text-gray-500 ml-1">
                        ({surveyStats.surveys.total > 0 ? Math.round((surveyStats.surveys.byUserType.consumer || 0) / surveyStats.surveys.total * 100) : 0}%)
                      </span>
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all"
                      style={{
                        width: `${surveyStats.surveys.total > 0 ? (surveyStats.surveys.byUserType.consumer || 0) / surveyStats.surveys.total * 100 : 0}%`
                      }}
                    ></div>
                  </div>
                </div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">👔 经营者</span>
                    <span className="text-sm font-semibold text-gray-800">
                      {surveyStats.surveys.byUserType.operator || 0}
                      <span className="text-xs text-gray-500 ml-1">
                        ({surveyStats.surveys.total > 0 ? Math.round((surveyStats.surveys.byUserType.operator || 0) / surveyStats.surveys.total * 100) : 0}%)
                      </span>
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-orange-500 h-2 rounded-full transition-all"
                      style={{
                        width: `${surveyStats.surveys.total > 0 ? (surveyStats.surveys.byUserType.operator || 0) / surveyStats.surveys.total * 100 : 0}%`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 意见征集统计仪表盘 */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6 text-center">💬 意见征集仪表盘</h2>
          <div className="space-y-6">
            {/* 总提交数仪表盘 */}
            <div className="flex flex-col items-center">
              <ChartContainer config={{
                total: { label: '总提交数', color: '#22c55e' }
              }} className="h-[200px] w-full">
                <RadialBarChart 
                  innerRadius="60%" 
                  outerRadius="90%" 
                  data={[
                    { 
                      name: 'total', 
                      value: surveyStats.opinions.total, 
                      fill: '#22c55e' 
                    }
                  ]}
                  startAngle={180} 
                  endAngle={0}
                >
                  <RadialBar 
                    dataKey="value" 
                    cornerRadius={10} 
                    fill="#22c55e"
                    background={{ fill: '#dcfce7' }}
                  />
                  <text 
                    x="50%" 
                    y="50%" 
                    textAnchor="middle" 
                    dominantBaseline="middle"
                    className="text-3xl font-bold fill-green-600"
                  >
                    {surveyStats.opinions.total}
                  </text>
                  <text 
                    x="50%" 
                    y="60%" 
                    textAnchor="middle" 
                    dominantBaseline="middle"
                    className="text-sm fill-gray-600"
                  >
                    总提交数
                  </text>
                </RadialBarChart>
              </ChartContainer>
            </div>

            {/* 今日提交仪表盘 */}
            <div className="flex flex-col items-center">
              <ChartContainer config={{
                today: { label: '今日提交', color: '#4ade80' }
              }} className="h-[150px] w-full">
                <RadialBarChart 
                  innerRadius="70%" 
                  outerRadius="90%" 
                  data={[
                    { 
                      name: 'today', 
                      value: surveyStats.opinions.today, 
                      fill: '#4ade80' 
                    }
                  ]}
                  startAngle={180} 
                  endAngle={0}
                >
                  <RadialBar 
                    dataKey="value" 
                    cornerRadius={10} 
                    fill="#4ade80"
                    background={{ fill: '#dcfce7' }}
                  />
                  <text 
                    x="50%" 
                    y="50%" 
                    textAnchor="middle" 
                    dominantBaseline="middle"
                    className="text-2xl font-bold fill-green-500"
                  >
                    {surveyStats.opinions.today}
                  </text>
                  <text 
                    x="50%" 
                    y="65%" 
                    textAnchor="middle" 
                    dominantBaseline="middle"
                    className="text-xs fill-gray-600"
                  >
                    今日提交
                  </text>
                </RadialBarChart>
              </ChartContainer>
            </div>

            {/* 用户类型分布 */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm font-medium text-gray-700 mb-3 text-center">用户类型分布</p>
              <div className="space-y-3">
                <div className="relative">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">👤 消费者</span>
                    <span className="text-sm font-semibold text-gray-800">
                      {surveyStats.opinions.byUserType.consumer || 0}
                      <span className="text-xs text-gray-500 ml-1">
                        ({surveyStats.opinions.total > 0 ? Math.round((surveyStats.opinions.byUserType.consumer || 0) / surveyStats.opinions.total * 100) : 0}%)
                      </span>
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all"
                      style={{
                        width: `${surveyStats.opinions.total > 0 ? (surveyStats.opinions.byUserType.consumer || 0) / surveyStats.opinions.total * 100 : 0}%`
                      }}
                    ></div>
                  </div>
                </div>
                <div className="relative">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-600">👔 经营者</span>
                    <span className="text-sm font-semibold text-gray-800">
                      {surveyStats.opinions.byUserType.operator || 0}
                      <span className="text-xs text-gray-500 ml-1">
                        ({surveyStats.opinions.total > 0 ? Math.round((surveyStats.opinions.byUserType.operator || 0) / surveyStats.opinions.total * 100) : 0}%)
                      </span>
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-orange-500 h-2 rounded-full transition-all"
                      style={{
                        width: `${surveyStats.opinions.total > 0 ? (surveyStats.opinions.byUserType.operator || 0) / surveyStats.opinions.total * 100 : 0}%`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 最近提交记录 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* 最近用户调研 */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">📋 最近用户调研</h2>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {surveyStats.surveys.recent.length === 0 ? (
              <p className="text-center text-gray-500 py-4 text-sm">暂无数据</p>
            ) : (
              surveyStats.surveys.recent.map((survey) => (
                <div key={survey.surveyId} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500">{survey.date} {survey.time}</span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      survey.userType === 'consumer' 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-orange-100 text-orange-700'
                    }`}>
                      {survey.userType === 'consumer' ? '👤 消费者' : '👔 经营者'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-600 font-mono truncate flex-1 mr-2" title={survey.ip}>
                      IP: {survey.ip}
                    </div>
                    <button
                      onClick={() => onViewDetail(survey.surveyId)}
                      className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition"
                    >
                      查看详情
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* 最近意见征集 */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">💬 最近意见征集</h2>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {surveyStats.opinions.recent.length === 0 ? (
              <p className="text-center text-gray-500 py-4 text-sm">暂无数据</p>
            ) : (
              surveyStats.opinions.recent.map((opinion) => (
                <div key={opinion.opinionId} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-gray-500">{opinion.date} {opinion.time}</span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      opinion.userType === 'consumer' 
                        ? 'bg-blue-100 text-blue-700' 
                        : 'bg-orange-100 text-orange-700'
                    }`}>
                      {opinion.userType === 'consumer' ? '👤 消费者' : '👔 经营者'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-gray-600 font-mono truncate flex-1 mr-2" title={opinion.ip}>
                      IP: {opinion.ip}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">
                        选择了 {opinion.selectedDirectionsCount} 个方向
                      </span>
                      <button
                        onClick={() => onViewDetail(opinion.opinionId)}
                        className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition"
                      >
                        查看详情
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* 数据分析 */}
      {surveyStats?.trends && surveyStats.trends.last7Days.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">📊 数据趋势分析</h2>
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">最近7天提交趋势</h3>
            <ChartContainer config={{
              surveys: { label: '用户调研', color: 'hsl(var(--chart-1))' },
              opinions: { label: '意见征集', color: 'hsl(var(--chart-2))' }
            }} className="h-[300px]">
              <LineChart data={surveyStats.trends.last7Days}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="surveys" stroke="var(--color-surveys)" strokeWidth={2} name="用户调研" />
                <Line type="monotone" dataKey="opinions" stroke="var(--color-opinions)" strokeWidth={2} name="意见征集" />
              </LineChart>
            </ChartContainer>
          </div>
        </div>
      )}

      {/* 意见征集方向统计 */}
      {surveyStats?.directionStats && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">📈 意见征集方向热度</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">方向选择统计</h3>
              <div className="space-y-3">
                {Object.entries(surveyStats.directionStats).map(([key, stat]) => (
                  <div key={key} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-700 flex-1">{stat.name}</span>
                    <div className="flex items-center gap-3">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{
                            width: `${surveyStats.opinions.total > 0 ? (stat.count / surveyStats.opinions.total * 100) : 0}%`
                          }}
                        ></div>
                      </div>
                      <span className="text-sm font-bold text-gray-800 min-w-[40px] text-right">
                        {stat.count}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-700 mb-3">饼图分布</h3>
              <ChartContainer config={{
                direction1: { label: surveyStats.directionStats.direction1.name, color: '#8884d8' },
                direction2: { label: surveyStats.directionStats.direction2.name, color: '#82ca9d' },
                direction3: { label: surveyStats.directionStats.direction3.name, color: '#ffc658' },
                direction4: { label: surveyStats.directionStats.direction4.name, color: '#ff7300' }
              }} className="h-[250px]">
                <PieChart>
                  <Pie
                    data={[
                      { name: surveyStats.directionStats.direction1.name, value: surveyStats.directionStats.direction1.count },
                      { name: surveyStats.directionStats.direction2.name, value: surveyStats.directionStats.direction2.count },
                      { name: surveyStats.directionStats.direction3.name, value: surveyStats.directionStats.direction3.count },
                      { name: surveyStats.directionStats.direction4.name, value: surveyStats.directionStats.direction4.count }
                    ]}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {[
                      { name: surveyStats.directionStats.direction1.name, value: surveyStats.directionStats.direction1.count },
                      { name: surveyStats.directionStats.direction2.name, value: surveyStats.directionStats.direction2.count },
                      { name: surveyStats.directionStats.direction3.name, value: surveyStats.directionStats.direction3.count },
                      { name: surveyStats.directionStats.direction4.name, value: surveyStats.directionStats.direction4.count }
                    ].map((entry, index) => {
                      const colors = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300']
                      return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    })}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ChartContainer>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
