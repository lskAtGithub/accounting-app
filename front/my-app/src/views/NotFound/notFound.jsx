import { Link } from 'react-router'
import './notFound.css'

function NotFound() {
  return (
    <div className='not-found'>
      <div className='not-found-code'>404</div>
      <div className='not-found-text'>页面不存在</div>
      <Link className='not-found-back' to='/home'>
        返回首页
      </Link>
    </div>
  )
}

export default NotFound
