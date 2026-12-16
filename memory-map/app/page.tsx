'use client';

import { useState, useEffect, useRef } from 'react';
import GroupCard from './components/GroupCard';
import type { Group } from './types/group';
import MapView from './components/MapView';
import Image from "next/image";;
import './globals.css';
import AppLayout from './components/layout/AppLayout'; 

export default function Home() {
  
  const nextGroupId = useRef(2);

  const [groups, setGroups] = useState<Group[]>([
    {
      id: 1,
      name: "個人マップ",
      center: [139.7671, 35.6812],
    },
  ]);

  const [selectedGroupId, setSelectedGroupId] =useState<number | null>(null);

  //保存処理
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedGroups = localStorage.getItem('groups');

    if (savedGroups) {
    try {
      
      const parsedGroups = JSON.parse(savedGroups) as Group[];

      nextGroupId.current =
      Math.max(2, ...parsedGroups.map((group) => group.id)) + 1;
// eslint-disable-next-line react-hooks/set-state-in-effect
setGroups(
  parsedGroups.map((group) => ({
    ...group,
    center:
      group.center ??
      (group.id === 2
        ? [135.4959, 34.7025]
        : [139.7671, 35.6812]),
  }))
);
    } catch {
      console.log('保存データが正しくありません');
    }
  }
        // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if(!isLoaded) return;

    localStorage.setItem('groups', JSON.stringify(groups));
  }, [groups, isLoaded]);

  
  //サイドバー用
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  //思い出一覧用
  const [isMemoryOpen, setIsMemoryOpen] = useState(false);
  //思い出一覧の写真とコメント、全写真用
  const [memoryView, setMemoryView] = useState<'comments' | 'photos'>('comments');
  const memoryItems= [
  {
    id: 1,
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyyx05DM_jYGqV-v5bEAUn8J-nMbQTX0h7ZmxGKNyKng&s=10",
    comment: 'ラーメン',
  },
  {
    id: 2,
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzpU4gdA6X_tT7XUWPL-dOXeakyxKGUziDBguEnnVXdg&s=1",
    comment: 'ハンバーガー',
  }
]

  const [groupName, setGroupName] = useState('');
  //クリックしたときの座標
  const [selectedLocation, setSelectedLocation] =useState<[number, number] | null>(null);
  //写真を追加するためのボタン表示
  const [isAddMemoryOpen, setIsAddMemoryOpen] = useState(false);

  function addGroup() {
    const trimmedName = groupName.trim();

    if(trimmedName.trim() === ''){
      alert('グループ名を入力してください');
      return;
    }

    if(trimmedName.length > 15) {
      alert('グループ名は15文字で入力してください');
      return;
    };

    if(groups.some((group) => group.name === trimmedName)) {
      alert('同じ名前のグループがあります');
      setGroupName('');
      return;
    }

    const newGroup: Group = {
      id: nextGroupId.current,
      name: trimmedName,
      center: currentCenter ?? [139.7671, 35.6812],
    }
    nextGroupId.current += 1;

    setGroups((prevGroups) =>[...prevGroups, newGroup]);

    setGroupName('');
  }
  //グループの削除
  function deleteGroup(id: number) {
    setGroups((prevGroups) => 
      prevGroups.filter((group) =>group.id !==id)
    );
  };

  //地図の表示
  const selectedGroup = groups.find(
  (group) => group.id === selectedGroupId
);

const [currentCenter, setCurrentCenter] = useState<[number, number]>([139.7671, 35.6812]);

useEffect(() => {
  navigator.geolocation.getCurrentPosition((position) => {
    setCurrentCenter([
      position.coords.longitude,
      position.coords.latitude,
    ])
  },
  (error) => {
      console.error("現在地を取得できませんでした", error);
      setCurrentCenter([139.7671, 35.6812]);
    }
)
}, []);

useEffect(() => {
  if(!currentCenter)return;
  // eslint-disable-next-line react-hooks/set-state-in-effect
  setGroups((groups) => 
    groups.map((group)=>({...group, center: currentCenter}))
  );
},[currentCenter]);

  return (
    <main>

      {/* レイアウト */}
      {/* <AppLayout>
        <h1>My App</h1>
      </AppLayout> */}


      <div className='head'>
        <button onClick={() => setIsMenuOpen((open) => !open)} className=''>
          ☰
        </button>
        <input type='text' placeholder='検索...'/>
        <button>検索</button>
        <p>選択中の地図：{selectedGroup?.name ?? "グループを選択してください"}</p>
        {selectedLocation && (
          <p>
            選択した場所：経度 {selectedLocation[0]}、緯度 {selectedLocation[1]}
          </p>
        )}
      </div>
      
      
      {isMenuOpen && (
        <aside className={`saidebar ${isMenuOpen ? "is-open" : ""}`}>
          <button onClick={() =>setIsMenuOpen((open) => !open)}
          >
            ×
          </button>
            <input 
        type='text'
        value={groupName}
        maxLength={15}
        onChange={(e) => {

          setGroupName(e.target.value)
        }}
        placeholder='グループ名を入力'
      />
      <button onClick={addGroup} >
        + グループを作成
      </button>

      {groups.map((group) => (
        <GroupCard
          key={group.id}
          group={group}
          onDelete={deleteGroup}
          onSelect={() => { 
            setSelectedGroupId(group.id);
            setIsMenuOpen(false)      
          }}
        />
      ))}

      <button onClick={() => {
        setIsMemoryOpen((open) => !open)
        setIsMenuOpen(false);
      }}>
        思い出一覧
      </button>
        
        </aside>
      )}

      {isMemoryOpen &&(
        <aside>
          <button onClick={() => setIsMemoryOpen(false)}>×</button>
          <div className='memorymenu'>
            <button 
              className={memoryView === "comments" ? "active-tab" : ""}
              onClick={() => setMemoryView('comments')}
            >
              写真とコメント
            </button>
            <p>|</p>
            <button 
              className={memoryView === "photos" ? "active-tab" : ""}  
              onClick={() => setMemoryView('photos')}
            >
              全写真
            </button>
          </div>
          
          {memoryView === 'comments' ? (
            <div className='memory-list'>
              {memoryItems.map((item) => (
                <div className='item' key={item.id}>
                  <Image
                    src={item.src}
                    alt={item.comment}
                    width={200}
                    height={200}
                    unoptimized
                  />
                  <p>{item.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className='memory-photos'>
              {memoryItems.map((item) => (
                <Image
                  key={item.id}
                  src={item.src}
                  alt={item.comment}
                  width={200}
                  height={200}
                  unoptimized
                />
              ))}
            </div>
          )
          }

        </aside>
      )}
      
      <div className="map">
        <MapView 
          center={selectedGroup?.center ?? currentCenter} 
          selectedLocation={selectedLocation}
          onMapClick={(location) => setSelectedLocation(location)}
        />
        {selectedLocation && (
          <section className='place-panel'>
            <button
              className='place-panel-close'
              onClick={() => {
                setSelectedLocation(null)
              }}
              aria-label='閉じる'
            >
              ×
            </button>

            <h2>選択した場所</h2>

            <p>
              経度: {selectedLocation[0].toFixed(5)}
              <br />
              緯度: {selectedLocation[1].toFixed(5)}
            </p>

            <div className='place-actions'>
              <button onClick={() => setIsAddMemoryOpen(true)} className='place-button'>
                写真を追加する
              </button>
              <button className='place-button'>投稿</button>
              <button className='place-button'>写真一覧</button>
            </div>
            <div>

            </div>
            
          </section>
        )}
      </div>
      
    </main>
  );
}


