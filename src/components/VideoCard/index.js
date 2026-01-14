import './index.css'
import {Link} from 'react-router-dom'

import ColorContext from '../../context/ColorContext'

const VideoCard = props => {
  const {each} = props
  const {channel} = each

  return (
    <ColorContext.Consumer>
      {value => {
        const {isDark} = value

        return (
          <Link
            to={`/videos/${each.id}`}
            className={isDark ? 'v-link vl-dark' : 'v-link'}
          >
            <li className="video-card">
              <img
                src={each.thumbnailUrl}
                alt="video thumbnail"
                className="video-thumbnail"
              />
              <div className="video-card-content">
                <img
                  src={channel.profile_image_url}
                  alt="channel logo"
                  className="ch-profile"
                />
                <div>
                  <p className="video-title">{each.title}</p>
                  <p>{channel.name}</p>
                  <div className="video-card-views">
                    <p className="margin">{each.viewCount}</p>
                    <p className="margin">{each.publishedAt}</p>
                  </div>
                </div>
              </div>
            </li>
          </Link>
        )
      }}
    </ColorContext.Consumer>
  )
}

export default VideoCard
