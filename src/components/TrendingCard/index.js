import './index.css'
import {Link} from 'react-router-dom'

const TrendingCard = props => {
  const {each, isDark} = props
  const {channel} = each

  return (
    <Link
      to={`/videos/${each.id}`}
      className={isDark ? 'v-link vl-dark' : 'v-link'}
    >
      <li className="trend-card">
        <img
          src={each.thumbnailUrl}
          alt="video thumbnail"
          className="trend-thumbnail"
        />
        <div className="trend-card-content">
          <p className="t-video-title">{each.title}</p>
          <p>{channel.name}</p>
          <div className="video-card-views">
            <p className="margin">{each.viewCount}</p>
            <p className="margin">{each.publishedAt}</p>
          </div>
        </div>
      </li>
    </Link>
  )
}

export default TrendingCard
