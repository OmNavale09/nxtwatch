import './index.css'

import {FaMoon, FaSun} from 'react-icons/fa'

import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Popup from 'reactjs-popup'

import ColorContext from '../../context/ColorContext'

const Header = props => {
  const logOut = () => {
    const {history} = props
    console.log(history)
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <ColorContext.Consumer>
      {value => {
        const {isDark, changeColor} = value
        const light =
          'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png'
        const dark =
          'https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-dark-theme-img.png'

        return (
          <div className={isDark ? 'header header-dark' : 'header'}>
            <Link to="/">
              <img
                src={isDark ? dark : light}
                alt="website logo"
                className="nav-logo"
              />
            </Link>
            <ul className="head-list">
              <li key="1">
                <button
                  type="button"
                  className="head-btn"
                  onClick={changeColor}
                  data-testid="theme"
                >
                  {isDark ? (
                    <FaSun size="2em" color="white" />
                  ) : (
                    <FaMoon size="2em" />
                  )}
                </button>
              </li>
              <li key="2">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/nxt-watch-profile-img.png"
                  alt="profile"
                  className="profile"
                />
              </li>
              <li key="3">
                <Popup
                  modal
                  trigger={
                    <button type="button" className="out-btn">
                      Logout
                    </button>
                  }
                >
                  {close => (
                    <div className="pop">
                      <p className="pop-p">Are you sure, you want to logout</p>
                      <div>
                        <button
                          type="button"
                          className="logoutbt"
                          onClick={() => close()}
                        >
                          Cancle
                        </button>
                        <button
                          type="button"
                          className="logoutbt"
                          onClick={logOut}
                        >
                          Confirm
                        </button>
                      </div>
                    </div>
                  )}
                </Popup>
              </li>
            </ul>
          </div>
        )
      }}
    </ColorContext.Consumer>
  )
}

export default withRouter(Header)
