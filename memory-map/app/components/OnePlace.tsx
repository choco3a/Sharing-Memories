import { useState } from 'react';
import MemoryAddForm from './memory/MemoryAddForm';

type OnePlaceProps = {
  location: [number, number];
  onClose: () => void;
};

export default function OnePlace({ location, onClose }: OnePlaceProps) {
  const [isAddMemoryOpen, setIsAddMemoryOpen] = useState(false);

  return (
    <aside className="memory-panel place-panel" aria-label="選択した場所">
      <div className="memory-panel-header">
        <div>
          <p className="memory-eyebrow">PLACE</p>
          <h2>選択した場所</h2>
        </div>
        <button className="memory-close" type="button" onClick={onClose} aria-label="閉じる">×</button>
      </div>
      <p className="place-coordinates">
        経度: {location[0].toFixed(5)}<br />緯度: {location[1].toFixed(5)}
      </p>
      <div className="place-actions">
        <button type="button" onClick={() => setIsAddMemoryOpen(true)} className="place-button">写真を追加する</button>
        <button type="button" className="place-button">投稿</button>
        <button type="button" className="place-button">写真一覧</button>
      </div>
      {isAddMemoryOpen && <MemoryAddForm />}
    </aside>
  );
}
