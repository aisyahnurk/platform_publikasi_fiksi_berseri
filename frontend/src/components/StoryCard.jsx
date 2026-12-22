import { Link } from 'react-router-dom';
import StoryCover from './StoryCover';
import { fmtCount } from '../dataDummy';
import { IconEye, IconHeart } from './Icons';

function StoryCard({ story }) {
  return (
    <Link to={`/story/${story.id}`} className="story-card">
      <StoryCover story={story} />
      <div className="story-card-body">
        <h3>{story.title}</h3>
        <p className="muted">@{story.author}</p>
        <div className="story-card-meta">
          <span><IconEye width={14} height={14} /> {fmtCount(story.reads)}</span>
          <span><IconHeart width={14} height={14} /> {fmtCount(story.votes)}</span>
          <span className={`pill ${story.format === 'chat' ? 'pill-mint' : 'pill-violet'}`}>
            {story.format === 'chat' ? 'Chat' : 'Novel'}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default StoryCard;
