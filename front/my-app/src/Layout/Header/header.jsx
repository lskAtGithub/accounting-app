import { NavLink } from 'react-router'
import { menus } from '@/router/menu.js'
import './header.css'

function Header() {
  return (
    <div className='header'>
      <div className='logo'>记账本</div>
      <div className='tabs-box'>
        {menus.map(({ path, title }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) => (isActive ? 'tab is-active' : 'tab')}
          >
            {title}
          </NavLink>
        ))}
      </div>
    </div>
  )
}

export default Header
