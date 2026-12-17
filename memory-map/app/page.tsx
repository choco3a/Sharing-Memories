'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import AppLayout from './components/layout/AppLayout';
import MapView from './components/MapView';
import type { Group } from './types/group';
import './globals.css';

const defaultCenter: [number, number] = [139.7671, 35.6812];

const memoryItems = [
  {
    id: 1,
    src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyyx05DM_jYGqV-v5bEAUn8J-nMbQTX0h7ZmxGKNyKng&s=10',
    comment: 'ラーメン',
  },
  {
    id: 2,
    src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzpU4gdA6X_tT7XUWPL-dOXeakyxKGUziDBguEnnVXdg&s=1',
    comment: 'ハンバーガー',
  },
];

export default function Home() {
  const nextGroupId = useRef(2);
  const [groups, setGroups] = useState<Group[]>([
    { id: 1, name: '個人マップ', center: defaultCenter },
  ]);
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentCenter, setCurrentCenter] = useState<[number, number]>(defaultCenter);
  const [selectedLocation, setSelectedLocation] = useState<[number, number] | null>(null);
  const [isMemoryOpen, setIsMemoryOpen] = useState(false);
  const [memoryView, setMemoryView] = useState<'comments' | 'photos'>('comments');
  const [isAddMemoryOpen, setIsAddMemoryOpen] = useState(false);

  useEffect(() => {
    const savedGroups = localStorage.getItem('groups');
    if (savedGroups) {
      try {
        const parsedGroups = JSON.parse(savedGroups) as Group[];
        nextGroupId.current = Math.max(1, ...parsedGroups.map((group) => group.id)) + 1;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setGroups(parsedGroups.map((group) => ({ ...group, center: group.center ?? defaultCenter })));
      } catch {
        console.error('保存されたグループを読み込めませんでした');
      }
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) localStorage.setItem('groups', JSON.stringify(groups));
  }, [groups, isLoaded]);

  useEffect(() => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => setCurrentCenter([coords.longitude, coords.latitude]),
      (error) => console.error('現在地を取得できませんでした', error),
    );
  }, []);

  const selectedGroup = groups.find((group) => group.id === selectedGroupId);

  function createGroup(name: string) {
    if (groups.some((group) => group.name === name)) {
      alert('同じ名前のグループがあります');
      return;
    }
    const newGroup: Group = { id: nextGroupId.current++, name, center: currentCenter };
    setGroups((previous) => [...previous, newGroup]);
    setSelectedGroupId(newGroup.id);
  }

  function deleteGroup(id: number) {
    setGroups((previous) => previous.filter((group) => group.id !== id));
    if (selectedGroupId === id) setSelectedGroupId(null);
  }

  return (
    <AppLayout
      groups={groups}
      selectedGroupId={selectedGroupId}
      onCreateGroup={createGroup}
      onSelectGroup={setSelectedGroupId}
      onDeleteGroup={deleteGroup}
      onOpenMemories={() => setIsMemoryOpen(true)}
    >
      <main>
        <header className="head">
          <input type="search" placeholder="検索..." aria-label="地図を検索" />
          <button type="button">検索</button>
          <p>選択中の地図：{selectedGroup?.name ?? 'グループを選択してください'}</p>
          {selectedLocation && (
            <p>選択した場所：経度 {selectedLocation[0]}、緯度 {selectedLocation[1]}</p>
          )}
        </header>

        {isMemoryOpen && (
          <aside className="memory-panel">
            <button type="button" onClick={() => setIsMemoryOpen(false)} aria-label="閉じる">×</button>
            <div className="memorymenu">
              <button
                type="button"
                className={memoryView === 'comments' ? 'active-tab' : ''}
                onClick={() => setMemoryView('comments')}
              >写真とコメント</button>
              <button
                type="button"
                className={memoryView === 'photos' ? 'active-tab' : ''}
                onClick={() => setMemoryView('photos')}
              >全写真</button>
            </div>
            {memoryView === 'comments' ? (
              <div className="memory-list">
                {memoryItems.map((item) => (
                  <div className="item" key={item.id}>
                    <Image src={item.src} alt={item.comment} width={200} height={200} unoptimized />
                    <p>{item.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="memory-photos">
                {memoryItems.map((item) => (
                  <Image key={item.id} src={item.src} alt={item.comment} width={200} height={200} unoptimized />
                ))}
              </div>
            )}
          </aside>
        )}

        <div className="map">
          <MapView
            center={selectedGroup?.center ?? currentCenter}
            selectedLocation={selectedLocation}
            onMapClick={setSelectedLocation}
          />
          {selectedLocation && (
            <section className="place-panel">
              <button
                type="button"
                className="place-panel-close"
                onClick={() => setSelectedLocation(null)}
                aria-label="閉じる"
              >×</button>
              <h2>選択した場所</h2>
              <p>経度: {selectedLocation[0].toFixed(5)}<br />緯度: {selectedLocation[1].toFixed(5)}</p>
              <div className="place-actions">
                <button type="button" onClick={() => setIsAddMemoryOpen(true)} className="place-button">写真を追加する</button>
                <button type="button" className="place-button">投稿</button>
                <button type="button" className="place-button">写真一覧</button>
              </div>
              {isAddMemoryOpen && <p>写真の追加機能は準備中です。</p>}
            </section>
          )}
        </div>
      </main>
    </AppLayout>
  );
}
