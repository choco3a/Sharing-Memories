import { useState } from "react";

export default function Sidebar() {
  

  return (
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
  )
};