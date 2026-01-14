import './index.css'
import {Link} from 'react-router-dom'

const SavedCard = props => {
  const {each, isDark} = props
  const {thumbnailUrl, title, publishedAt, viewCount, name} = each

  return (
    <Link
      to={`/videos/${each.id}`}
      className={isDark ? 'v-link vl-dark' : 'v-link'}
    >
      <li className="trend-card">
        <img src={thumbnailUrl} alt="thumbnail" className="trend-thumbnail" />
        <div className="trend-card-content">
          <p className="t-video-title">{title}</p>
          <p>{name}</p>
          <div className="video-card-views">
            <p className="margin">{viewCount}</p>
            <p className="margin">{publishedAt}</p>
          </div>
        </div>
      </li>
    </Link>
  )
}

export default SavedCard
