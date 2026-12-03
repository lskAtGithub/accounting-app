import { useMemo } from 'react'
import ReactEChartsCore from 'echarts-for-react/lib/core'
import * as echarts from 'echarts/core'
import { LineChart, PieChart } from 'echarts/charts'
import { TitleComponent, TooltipComponent, GridComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import EmptyComp from '@/components/EmptyComp/EmptyComp'
import './home.css'

echarts.use([LineChart, PieChart, TitleComponent, TooltipComponent, GridComponent, CanvasRenderer])

const trendDates = Array.from({ length: 19 }, (_, i) => {
  const d = new Date(2026, 11, 3 - (18 - i))
  return `${d.getMonth() + 1}-${String(d.getDate()).padStart(2, '0')}`
})

const trendValues = [
  11800, 11800, 11720, 11350, 11350, 11180, 10760, 10760, 10420, 10420, 9980, 9980, 9760, 9420,
  9420, 9280, 9080, 9080, 8920,
]

const categories = [
  { name: '旅行', value: 2232.0, percent: '72.5%' },
  { name: '购物', value: 512.0, percent: '16.6%' },
  { name: '餐饮', value: 204.0, percent: '6.6%' },
  { name: '饮料', value: 84.0, percent: '2.7%' },
  { name: '交通', value: 48.0, percent: '1.6%' },
]

const categoryColors = ['#eb5454', '#f8ac3d', '#5470c6', '#3ba272', '#9a60b4']

const heatData = [
  { month: '1月', value: 252 },
  { month: '2月', value: 458 },
  { month: '3月', value: 336 },
  { month: '4月', value: 1044 },
  { month: '5月', value: 611 },
  { month: '6月', value: 252 },
  { month: '7月', value: 553 },
  { month: '8月', value: 336 },
  { month: '9月', value: 1234 },
  { month: '10月', value: 3080 },
  { month: '11月', value: null },
  { month: '12月', value: null },
]

const maxHeat = 3080

function heatColor(value) {
  if (value === null) return '#f2f3f5'
  const t = value / maxHeat
  const mix = (a, b) => Math.round(a + (b - a) * t)
  return `rgb(${mix(253, 235)}, ${mix(240, 84)}, ${mix(240, 84)})`
}

function Home() {
  const trendOption = useMemo(
    () => ({
      tooltip: { trigger: 'axis', valueFormatter: v => `¥${v}` },
      grid: { left: 8, right: 8, top: 10, bottom: 20, containLabel: true },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: trendDates,
        axisTick: { show: false },
        axisLine: { lineStyle: { color: '#ebeef5' } },
        axisLabel: { color: '#b3b8c2', fontSize: 10, interval: 5 },
      },
      yAxis: {
        type: 'value',
        min: 8000,
        splitLine: { show: false },
        axisLabel: { show: false },
      },
      series: [
        {
          type: 'line',
          data: trendValues,
          smooth: true,
          symbol: 'none',
          lineStyle: { color: '#f5b921', width: 2 },
          areaStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: 'rgba(245, 185, 33, 0.45)' },
                { offset: 1, color: 'rgba(245, 185, 33, 0.05)' },
              ],
            },
          },
        },
      ],
    }),
    [],
  )

  const pieOption = useMemo(
    () => ({
      tooltip: { trigger: 'item', valueFormatter: v => `¥${v.toFixed(2)}` },
      color: categoryColors,
      title: {
        text: '{t|本月支出}\n{v|3080.00}\n{s|5 个分类}',
        left: 'center',
        top: 'center',
        textStyle: {
          rich: {
            t: { color: '#99a0ad', fontSize: 12, lineHeight: 22 },
            v: { color: '#19be6b', fontSize: 16, fontWeight: 700, lineHeight: 24 },
            s: { color: '#c3c8d1', fontSize: 11, lineHeight: 18 },
          },
        },
      },
      series: [
        {
          type: 'pie',
          radius: ['55%', '75%'],
          center: ['50%', '50%'],
          label: { show: false },
          labelLine: { show: false },
          data: categories.map(c => ({ name: c.name, value: c.value })),
        },
      ],
    }),
    [],
  )

  return (
    <div className='home-page'>
      <div className='panel overview-panel'>
        <div className='overview-left'>
          <div className='book-meta'>
            <span className='book-tip'>📖 当前账本 · 本月</span>
          </div>
          <div className='book-title'>
            日常生活 <span className='currency-tag'>CNY</span>
          </div>
          <div className='balance-label'>本月结余</div>
          <div className='balance-value'>¥8920.00</div>
          <div className='stat-row'>
            <div className='stat-item'>
              <div className='stat-name'>↘ 本月收入</div>
              <div className='stat-value red'>¥1.2万</div>
            </div>
            <div className='stat-item'>
              <div className='stat-name'>↗ 本月支出</div>
              <div className='stat-value green'>¥3080.00</div>
            </div>
            <div className='stat-item'>
              <div className='stat-name'>🗓 记账笔数</div>
              <div className='stat-value dark'>
                64 <span className='stat-unit'>笔</span>
              </div>
            </div>
            <div className='stat-item'>
              <div className='stat-name'>📅 记账天数</div>
              <div className='stat-value dark'>
                293 <span className='stat-unit'>天</span>
              </div>
            </div>
          </div>
          <div className='tag-row'>
            <span className='tag'>📊 本月预算 62%</span>
            <span className='tag orange'>⚠ 异常 3 个月</span>
            <span className='tag-link'>点击查看详值</span>
          </div>
        </div>
        <div className='trend-card'>
          <div className='trend-head'>
            <span className='trend-title'>本月结余走势</span>
            <span className='trend-days'>19天</span>
          </div>
          <div className='trend-tabs'>
            <button className='trend-tab active'>本月</button>
            <button className='trend-tab'>今年</button>
            <button className='trend-tab'>汇总</button>
          </div>
          <ReactEChartsCore echarts={echarts} option={trendOption} style={{ height: 180 }} />
        </div>
      </div>

      <div className='metric-row'>
        <div className='metric-card pink'>
          <div className='metric-name'>💗 本月储蓄率</div>
          <div className='metric-value red'>74.3%</div>
          <div className='progress-bar'>
            <div className='progress-inner' style={{ width: '74.3%' }} />
          </div>
          <div className='metric-foot'>每 100 元收入存下约 74 元</div>
        </div>
        <div className='metric-card green'>
          <div className='metric-name'>💰 本月日均支出</div>
          <div className='metric-value green'>¥154.00</div>
          <div className='metric-foot'>本月已过 20 天，合计支出 3,080</div>
        </div>
        <div className='metric-card blue'>
          <div className='metric-name'>📘 记账习惯</div>
          <div className='metric-value dark'>
            0.22 <span className='metric-unit'>笔 / 天</span>
          </div>
          <div className='metric-foot'>累计 64 笔 · 记账 293 天</div>
        </div>
      </div>

      <div className='section-title'>扩展分析</div>

      <div className='analyze-row'>
        <div className='panel analyze-card'>
          <div className='analyze-head'>
            <span className='analyze-title'>本月支出分类</span>
            <span className='analyze-total'>
              合计 <b>3080.00</b>
            </span>
          </div>
          <div className='analyze-body'>
            <ReactEChartsCore
              echarts={echarts}
              option={pieOption}
              style={{ width: 200, height: 220 }}
            />
            <div className='legend-table'>
              {categories.map((c, i) => (
                <div className='legend-row' key={c.name}>
                  <span className='legend-name'>
                    <span className='legend-dot' style={{ background: categoryColors[i] }} />
                    {c.name}
                  </span>
                  <span className='legend-percent'>{c.percent}</span>
                  <span className='legend-value'>{c.value.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className='panel analyze-card'>
          <div className='analyze-head'>
            <span className='analyze-title'>2026 年月度支出热力</span>
            <span className='analyze-total'>颜色越深 = 支出越大</span>
          </div>
          <div className='heat-grid'>
            {heatData.map(m => (
              <div
                className={`heat-cell${m.value === maxHeat ? ' hot' : ''}`}
                key={m.month}
                style={{ background: heatColor(m.value) }}
              >
                <div className='heat-month'>{m.month}</div>
                <div className='heat-value'>
                  {m.value === null ? '–' : m.value.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
