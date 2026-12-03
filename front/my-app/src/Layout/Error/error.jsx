import { isRouteErrorResponse, Link, useRouteError } from 'react-router'
import './error.css'

function ErrorPage() {
  const error = useRouteError()
  const response = isRouteErrorResponse(error) ? error : null

  return (
    <div className='error-page'>
      <div className='error-code'>{response?.status ?? '出错了'}</div>
      <div className='error-text'>{response?.statusText ?? error?.message ?? '页面渲染异常'}</div>
      <Link className='error-back' to='/home'>
        返回首页
      </Link>
    </div>
  )
}

export default ErrorPage
