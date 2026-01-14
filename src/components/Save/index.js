import './index.css'

import {Component} from 'react'

import Header from '../Header'
import LeftNavItem from '../LeftNavItem'
import SavedCard from '../SavedCard'

import ColorContext from '../../context/ColorContext'

class Save extends Component {
  renderNoSaved = isDark => (
    <div className={isDark ? 'no-save-con ns-dark' : 'no-save-con'}>
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-saved-videos-img.png"
        alt="no saved videos"
        className="no-save"
      />
      <h1 className="ns-head">No Saved Videos Found</h1>
      <p>You can save your videos while watching them.</p>
    </div>
  )

  render() {
    return (
      <ColorContext.Consumer>
        {value => {
          const {isDark, list} = value

          return (
            <>
              <Header />
              <div className="home">
                <LeftNavItem />
                <div className={isDark ? 't-result tr-dark' : 't-result'}>
                  <div className={isDark ? 't-heading th-dark' : 't-heading'}>
                    <h1 className="t-head">Saved Videos</h1>
                  </div>
                  {list.length === 0 ? (
                    this.renderNoSaved(isDark)
                  ) : (
                    <ul className="save-card-list">
                      {list.map(each => (
                        <SavedCard each={each} key={each.id} isDark={isDark} />
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </>
          )
        }}
      </ColorContext.Consumer>
    )
  }
}

export default Save
