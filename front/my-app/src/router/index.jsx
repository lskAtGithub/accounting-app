import { createBrowserRouter, Navigate } from 'react-router'
import Layout from '@/Layout/layout.jsx'
import ErrorPage from '@/Layout/Error/error.jsx'
import { Classify, Home, NotFound, Tag, Trade } from './views.js'

const routes = [
  {
    path: '/',
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Navigate to='home' replace /> },
      { path: 'home', element: <Home />, handle: { title: '首页' } },
      { path: 'trade', element: <Trade />, handle: { title: '交易' } },
      { path: 'classify', element: <Classify />, handle: { title: '分类' } },
      { path: 'tag', element: <Tag />, handle: { title: '标签' } },
      { path: '*', element: <NotFound />, handle: { title: '404' } },
    ],
  },
]

const router = createBrowserRouter(routes)

export default router
