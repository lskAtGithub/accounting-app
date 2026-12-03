import EmptyComp from '@/components/EmptyComp/EmptyComp'
import TradeTag from '@/components/TagComp/TagComp'
import './trade.css'

const trades = [
  {
    id: 1,
    date: '2026-12-03',
    name: '午餐',
    category: '餐饮',
    tags: [
      { name: '必要', type: 'danger' },
      { name: '工作日', type: 'info' },
    ],
    amount: -38.0,
  },
  {
    id: 2,
    date: '2026-12-03',
    name: '地铁',
    category: '交通',
    tags: [{ name: '必要', type: 'danger' }],
    amount: -6.0,
  },
  {
    id: 3,
    date: '2026-12-02',
    name: '工资',
    category: '收入',
    tags: [{ name: '固定', type: 'success' }],
    amount: 12000,
  },
  {
    id: 4,
    date: '2026-12-01',
    name: '超市',
    category: '购物',
    tags: [
      { name: '囤货', type: 'warning' },
      { name: '可报销', type: 'primary' },
    ],
    amount: -235.5,
  },
]

function Trade() {
  return (
    <div className='trade-page'>
      <EmptyComp text='暂无账单，去记一笔吧'>
        {trades.length > 0 && (
          <ul className='trade-list'>
            {trades.map(t => (
              <li key={t.id}>
                <div className='trade-info'>
                  <span className='trade-name'>{t.name}</span>
                  <div className='trade-meta'>
                    <span>
                      {t.date} · {t.category}
                    </span>
                    {t.tags.map(tag => (
                      <TradeTag type={tag.type} key={tag.name}>
                        {tag.name}
                      </TradeTag>
                    ))}
                  </div>
                </div>
                <span className={`trade-amount${t.amount > 0 ? ' income' : ''}`}>
                  {t.amount > 0 ? '+' : '-'}
                  {Math.abs(t.amount).toFixed(2)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </EmptyComp>
    </div>
  )
}

export default Trade
