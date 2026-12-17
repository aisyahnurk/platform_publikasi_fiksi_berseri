import { IconChat } from './Icons';

// Sampul buku dibuat dari CSS saja: gradasi + judul bertipografi besar.
function StoryCover({ story, size = 'md' }) {
  const { cover } = story;
  // Perkecil judul bila ada kata yang sangat panjang, supaya tidak terpotong di tengah kata.
  const longest = Math.max(...story.title.split(/\s+/).map((w) => w.length), 1);
  const titleSize = Math.min(14, 80 / (longest * 0.62));
  return (
    <div
      className={`cover cover-${size}`}
      style={{ '--c1': cover.from, '--c2': cover.to, '--ci': cover.ink, '--t': `${titleSize}cqw` }}
      role="img"
      aria-label={`Sampul ${story.title}`}
    >
      <div className="cover-in">
        <span className="cover-genre">{story.genre}</span>
        <span className="cover-title">{story.title}</span>
        {story.format === 'chat' && (
          <span className="cover-chat" title="Cerita berformat chat">
            <IconChat width={14} height={14} />
          </span>
        )}
      </div>
    </div>
  );
}

export default StoryCover;
