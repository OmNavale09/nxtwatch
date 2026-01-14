import './index.css'

import {Link} from 'react-router-dom'

const GamingCard = props => {
  const {each, isDark} = props

  return (
    <Link
      to={`/videos/${each.id}`}
      className={isDark ? 'v-link vl-dark' : 'v-link'}
    >
      <li className="game-card">
        <img
          src={each.thumbnailUrl}
          alt="video thumbnail"
          className="game-thumbnail"
        />
        <div className="game-card-content">
          <p className="g-video-title">{each.title}</p>
          <p>{each.viewCount} Watching Worldwide</p>
        </div>
      </li>
    </Link>
  )
}

export default GamingCard
