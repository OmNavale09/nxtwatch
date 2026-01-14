import './index.css'

import {Component} from 'react'
import Cookies from 'js-cookie'
import ReactPlayer from 'react-player'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import LeftNavItem from '../LeftNavItem'

import ColorContext from '../../context/ColorContext'

class SpecificVideo extends Component {
  state = {video: {}, channel: {}, isLodaing: true, isSaved: false}

  componentDidMount() {
    this.getVideo()
  }

  getVideo = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    }

    const response = await fetch(`https://apis.ccbp.in/videos/${id}`, options)
    const data = await response.json()

    if (response.ok) {
      const video = data.video_details
      const camel = {
        id: video.id,
        title: video.title,
        videoUrl: video.video_url,
        thumbnailUrl: video.thumbnail_url,
        channel: video.channel,
        viewCount: video.view_count,
        publishedAt: video.published_at,
        description: video.description,
      }
      const {channel} = camel
      const camelCh = {
        name: channel.name,
        profileImageUrl: channel.profile_image_url,
        subscriberCount: channel.subscriber_count,
      }
      this.setState({video: camel, channel: camelCh, isLodaing: false})
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="ThreeDots" color="#0b69ff" height="50" width="50" />
    </div>
  )

  render() {
    const {video, channel, isLodaing, isSaved} = this.state

    return (
      <ColorContext.Consumer>
        {value => {
          const {isDark, addItem} = value
          const {thumbnailUrl, title, publishedAt, viewCount, id} = video
          const obj = {
            id,
            thumbnailUrl,
            title,
            publishedAt,
            viewCount,
            name: channel.name,
            saved: isSaved,
          }
          const onAdd = () => {
            addItem(obj)
          }

          return (
            <>
              <Header />
              <div className="home">
                <LeftNavItem />
                <div className="spv">
                  <div className={isDark ? 'sp-result sr-dark' : 'sp-result'}>
                    {isLodaing && this.renderLoader()}
                    <div className="yt">
                      <ReactPlayer
                        url={video.videoUrl}
                        width={1100}
                        height={600}
                      />
                    </div>
                    <p>{video.title}</p>
                    <div className="sp-btn-con">
                      <div className="row">
                        <p>{video.viewCount}</p>
                        <p>{video.publishedAt}</p>
                      </div>
                      <div className="row2">
                        <p>Like</p>
                        <p>Dislike</p>
                        <button type="button" onClick={onAdd}>
                          save
                        </button>
                      </div>
                    </div>
                    <hr />
                    <div className="row3">
                      <img
                        src={channel.profileImageUrl}
                        alt="channel logo"
                        className="ch-img"
                      />
                      <div>
                        <p>{channel.name}</p>
                        <p>{channel.subscriberCount} subscribers</p>
                        <p>{video.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )
        }}
      </ColorContext.Consumer>
    )
  }
}

export default SpecificVideo
