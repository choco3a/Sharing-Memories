'use client';

import { useState, useEffect, useRef } from 'react';
import GroupCard from './components/GroupCard';
import type { Group } from './types/group';
import MapView from './components/MapView'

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

  

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMemoryOpen, setIsMemoryOpen] = useState(false);


  const [groupName, setGroupName] = useState('');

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

const [currentCenter, setCurrentCenter] = useState<[number, number] | null>(null);

useEffect(() => {
  navigator.geolocation.getCurrentPosition((position) => {
    setCurrentCenter([
      position.coords.longitude,
      position.coords.latitude,
    ])
  },
  (error) => {
      console.error("現在地を取得できませんでした", error);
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
      <div className='head'>
        <button onClick={() => setIsMenuOpen((open) => !open)} className='p-10'>
          ☰
        </button>
        <input type='text' placeholder='検索...'/>
        <p>地図：{selectedGroup?.name ?? "グループを選択してください"}</p>
      </div>
      
      
      {isMenuOpen && (
        <aside className='bg-[#dcdcdc]'>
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
          onSelect={() => setSelectedGroupId(group.id)}
        />
      ))}

      <button onClick={() => setIsMemoryOpen((open) => !open)}>思い出一覧</button>
        
        </aside>
      )}

      {isMemoryOpen &&(
        <aside  className='bg-[#dcdcdy]'>
          <div>
            <button>写真とコメント</button>
            <p>|</p>
            <button>全写真</button>
          </div>
          
          <div></div>
        </aside>
      )}
      
      <div className="map">
        <MapView center={selectedGroup?.center ?? currentCenter} />
      </div>
      
    </main>
  );
}

