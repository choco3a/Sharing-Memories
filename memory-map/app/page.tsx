'use client';

import { useState, useEffect } from 'react';
import GroupCard from './components/GroupCard';
import type { Group } from './types/group';
import MapView from './components/MapView'

export default function Home() {
  

  const [groups, setGroups] = useState<Group[]>([
    {
      id: 1,
      name: "個人マップ",
    },
    {
      id: 2,
      name: "友人グループ",
    }
  ]);

  const [selectedGroupId, setSelectedGroupId] =useState<number | null>(null);

  //保存処理
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedGroups = localStorage.getItem('groups');

    if (savedGroups) {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setGroups(JSON.parse(savedGroups));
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
      id: Date.now(),
      name: trimmedName,
    }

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


  return (
    <main>
      <div className='min-h-20'>
        <button onClick={() => setIsMenuOpen((open) => !open)} className='p-10'>
        ☰
      </button>
      <input type='text' placeholder='検索...'/>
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
        
        </aside>
      )}
      
      <div className="map">
        <p>地図：{selectedGroup?.name ?? "グループを選択してください"}</p>
        <MapView />
      </div>
      
    </main>
  );
}

