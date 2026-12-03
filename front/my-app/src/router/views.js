import { lazy } from 'react'

export const Home = lazy(() => import('@/views/Home/home.jsx'))
export const Trade = lazy(() => import('@/views/Trade/trade.jsx'))
export const Classify = lazy(() => import('@/views/Classify/classify.jsx'))
export const Tag = lazy(() => import('@/views/Tag/tag.jsx'))
export const NotFound = lazy(() => import('@/views/NotFound/notFound.jsx'))
