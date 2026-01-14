import './index.css'

import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import LeftNavItem from '../LeftNavItem'
import GamingCard from '../GamingCard'

import ColorContext from '../../context/ColorContext'

class Gaming extends Component {
  state = {videoList: [], isLoading: true}

  componentDidMount() {
    this.getVideos()
  }

  getVideos = async () => {
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(`https://apis.ccbp.in/videos/gaming`, options)
    const data = await response.json()

    if (response.ok) {
      const {videos} = data
      const camelVideo = videos.map(each => ({
        id: each.id,
        title: each.title,
        thumbnailUrl: each.thumbnail_url,
        viewCount: each.view_count,
      }))
      this.setState({videoList: camelVideo, isLoading: false})
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  render() {
    const {videoList, isLoading} = this.state

    return (
      <ColorContext.Consumer>
        {value => {
          const {isDark} = value

          return (
            <>
              <Header />
              <div className="home">
                <LeftNavItem />
                <div className={isDark ? 't-result tr-dark' : 't-result'}>
                  <div className={isDark ? 't-heading th-dark' : 't-heading'}>
                    <h1 className="t-head">Gaming</h1>
                  </div>
                  {isLoading && this.renderLoader()}
                  <ul className="game-card-list">
                    {videoList.map(each => (
                      <GamingCard each={each} key={each.id} isDark={isDark} />
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )
        }}
      </ColorContext.Consumer>
    )
  }
}

export default Gaming
