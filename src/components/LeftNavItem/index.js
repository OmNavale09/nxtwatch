import './index.css'

import {Component} from 'react'
import {withRouter} from 'react-router-dom'

import ColorContext from '../../context/ColorContext'
import LeftNav from '../LeftNav'

const navList = [
  {text: 'Home', id: 1, to: '/'},
  {text: 'Trending', id: 2, to: '/trending'},
  {text: 'Gaming', id: 3, to: '/gaming'},
  {text: 'Saved videos', id: 4, to: '/saved-videos'},
]

class LeftNavItem extends Component {
  renderContact = () => (
    <div className="l-contact">
      <p>CONTACT US</p>
      <div className="contact-con">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-facebook-logo-img.png"
          alt="facebook logo"
          className="contact-logo"
        />
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-twitter-logo-img.png"
          alt="twitter logo"
          className="contact-logo"
        />
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-linked-in-logo-img.png"
          alt="linked in logo"
          className="contact-logo"
        />
      </div>
      <p>Enjoy! Now to see your channels and recommendations!</p>
    </div>
  )

  render() {
    const {match} = this.props
    const {path} = match
    return (
      <ColorContext.Consumer>
        {value => {
          const {isDark} = value

          return (
            <div className={isDark ? 'left-nav ln-dark' : 'left-nav'}>
              <ul className="left-list">
                {navList.map(each => (
                  <LeftNav
                    each={each}
                    key={each.id}
                    isDark={isDark}
                    path={path}
                  />
                ))}
              </ul>
              {this.renderContact()}
            </div>
          )
        }}
      </ColorContext.Consumer>
    )
  }
}

export default withRouter(LeftNavItem)
