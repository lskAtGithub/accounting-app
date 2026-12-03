import search_empty from '@/assets/icon/EmptyComp/search_empty.svg'
import './EmptyComp.css'

function EmptyComp({ text = '暂无数据', children }) {
  return (
    <>
      {children || (
        <div className='empty-container'>
          <img className='empty-icon' src={search_empty} alt='Empty' />
          <div>{text}</div>
        </div>
      )}
    </>
  )
}

export default EmptyComp
