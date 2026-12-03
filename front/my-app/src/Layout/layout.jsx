import { Suspense, useEffect } from 'react'
import { Outlet, useMatches } from 'react-router'
import Header from '@/Layout/Header/header.jsx'
import './layout.css'

const APP_TITLE = '记账本'

function Layout() {
  const matches = useMatches()
  const title = matches.at(-1)?.handle?.title

  useEffect(() => {
    document.title = title ? `${title} - ${APP_TITLE}` : APP_TITLE
  }, [title])

  return (
    <div className='app-main'>
      <Header />
      <div className='content-main'>
        <Suspense fallback={<div className='page-loading'>加载中...</div>}>
          <Outlet />
        </Suspense>
      </div>
    </div>
  )
}

export default Layout
