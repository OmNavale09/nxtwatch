import './index.css'

import {Component} from 'react'
import Cookies from 'js-cookie'
import {FaSearch} from 'react-icons/fa'
import Loader from 'react-loader-spinner'
import {ImCross} from 'react-icons/im'

import ColorContext from '../../context/ColorContext'
import Header from '../Header'
import LeftNavItem from '../LeftNavItem'
import VideoCard from '../VideoCard'

class Home extends Component {
  state = {
    videoList: [],
    search: '',
    isLoading: true,
    banner: true,
    isSuccess: true,
  }

  componentDidMount() {
    this.getVideos()
  }

  prime = () => {
    this.setState({banner: false})
  }

  getVideos = async () => {
    const {search} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(
      `https://apis.ccbp.in/videos/all?search=${search}`,
      options,
    )
    const data = await response.json()

    if (response.ok) {
      const {videos} = data
      const camelVideo = videos.map(each => ({
        id: each.id,
        title: each.title,
        thumbnailUrl: each.thumbnail_url,
        channel: each.channel,
        viewCount: each.view_count,
        publishedAt: each.published_at,
      }))
      this.setState({videoList: camelVideo, isLoading: false, isSuccess: true})
    } else {
      this.setState({isSuccess: false})
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  renderSearch = isDark => {
    const {search} = this.state

    return (
      <div className="h-search-con">
        <input
          type="search"
          placeholder="Search"
          onChange={this.searchVideo}
          className={isDark ? 'h-search h-search-d' : 'h-search'}
          value={search}
        />
        <button
          type="button"
          className={isDark ? 'h-search-button hsb-dark' : 'h-search-button'}
          onClick={this.getVideos}
          data-testid="searchButton"
        >
          <FaSearch color={isDark ? '#64748b' : '#212121'} />
        </button>
      </div>
    )
  }

  renderVideo = () => {
    const {videoList, isSuccess} = this.state
    return (
      <div>
        {isSuccess ? (
          <ul className="video-card-list">
            {videoList.map(each => (
              <VideoCard each={each} key={each.id} />
            ))}
          </ul>
        ) : (
          this.renderRetry()
        )}
      </div>
    )
  }

  renderRetry = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-failure-view-light-theme-img.png"
        alt="failure view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We are having troble completing your request.</p>
      <p>Please try again.</p>
      <button type="button" onClick={this.getVideos}>
        Retry
      </button>
    </div>
  )

  renderNoImg = isDark => (
    <div className={isDark ? 'no-video-con nvc-dark' : 'no-video-con'}>
      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-watch-no-search-results-img.png"
        alt="no videos"
        className="no-video"
      />
      <h1>No Search Results Found</h1>
      <p>Try different key words or remove search filter</p>
    </div>
  )

  searchVideo = event => {
    this.setState({search: event.target.value})
  }

  renderPrime = () => (
    <div className="banner" data-testid="banner">
      <div className="banner-logo-con">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
          alt="nxt watch logo"
        />
        <button
          type="button"
          className="banner-btn"
          onClick={this.prime}
          data-testid="close"
        >
          <ImCross />
        </button>
      </div>
      <div>
        <p className="banner-para">
          Buy Nxt Watch Premium prepaid plans with <br />
          UP!
        </p>
        <button type="button" className="banner-btn2">
          GET IT NOW
        </button>
      </div>
    </div>
  )

  render() {
    const {videoList, isLoading, banner} = this.state

    return (
      <>
        <ColorContext.Consumer>
          {value => {
            const {isDark} = value

            return (
              <>
                <Header />
                <div className="home">
                  <LeftNavItem />
                  <div className={isDark ? 'h-result dark' : 'h-result'}>
                    {banner && this.renderPrime()}
                    {this.renderSearch(isDark)}
                    {isLoading && this.renderLoader()}
                    {videoList.length === 0
                      ? this.renderNoImg(isDark)
                      : this.renderVideo(isDark)}
                  </div>
                </div>
              </>
            )
          }}
        </ColorContext.Consumer>
      </>
    )
  }
}

export default Home
