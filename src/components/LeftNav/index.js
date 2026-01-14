import './index.css'

import {Link} from 'react-router-dom'

import {FaHome} from 'react-icons/fa'
import {HiFire, HiSaveAs} from 'react-icons/hi'
import {IoGameController} from 'react-icons/io5'

const LeftNav = props => {
  const {each, isDark, path} = props

  const renderIcon = () => {
    switch (each.to) {
      case '/':
        return (
          <FaHome color={(path === each.to && 'red') || (isDark && 'white')} />
        )
      case '/trending':
        return (
          <HiFire color={(path === each.to && 'red') || (isDark && 'white')} />
        )
      case '/gaming':
        return (
          <IoGameController
            color={(path === each.to && 'red') || (isDark && 'white')}
          />
        )
      case '/saved-videos':
        return (
          <HiSaveAs
            color={(path === each.to && 'red') || (isDark && 'white')}
          />
        )
      default:
        return null
    }
  }

  let classA
  if (isDark) {
    if (path === each.to) classA = 'l-item dactive'
    else {
      classA = 'l-item'
    }
  }
  if (!isDark) {
    if (path === each.to) {
      classA = 'l-item active'
    } else {
      classA = 'l-item'
    }
  }

  return (
    <li className={classA}>
      <Link to={each.to} className={isDark ? 'link l-dark' : 'link'}>
        {renderIcon()}
        <p className="l-para">{each.text}</p>
      </Link>
    </li>
  )
}

export default LeftNav
