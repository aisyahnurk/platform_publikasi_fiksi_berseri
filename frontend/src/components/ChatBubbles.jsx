// Render isi chat AU. Mengikuti skema backend:
// characters[{id,name,position,bubble_color}] dan chat_content[{character_id,type,text,time}].

// Pilih warna teks yang terbaca di atas warna bubble tertentu.
function textOn(hex) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  if (!m) return '#16133a';
  const n = parseInt(m[1], 16);
  const lum = 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
  return lum > 150 ? '#16133a' : '#ffffff';
}

function ChatBubbles({ lines, characters, count = lines.length, endRef }) {
  const byId = Object.fromEntries(characters.map((c) => [c.id, c]));
  const visible = lines.slice(0, count);

  return (
    <div className="chat-flow">
      {visible.map((line, i) => {
        if (line.type === 'narration') {
          return <p key={i} className="chat-narration">{line.text}</p>;
        }
        const who = byId[line.character_id];
        const side = who?.position === 'right' ? 'right' : 'left';
        const prev = visible[i - 1];
        const showName = side === 'left' && (!prev || prev.character_id !== line.character_id);
        const bg = who?.bubble_color || '#ffffff';
        return (
          <div key={i} className={`chat-row chat-${side}`}>
            {side === 'left' && (
              <span className="chat-avatar" style={{ opacity: showName ? 1 : 0 }} aria-hidden="true">
                {who?.name?.[0] || '?'}
              </span>
            )}
            <div className="chat-col">
              {showName && who && <span className="chat-name">{who.name}</span>}
              <div className="chat-bubble" style={{ background: bg, color: textOn(bg) }}>
                {line.text}
                {line.time && <span className="chat-time">{line.time}</span>}
              </div>
            </div>
          </div>
        );
      })}
      <div ref={endRef} />
    </div>
  );
}

export default ChatBubbles;
