'use client';

import GroupForm from '../groups/GroupForm';
import GroupList from '../groups/GroupList';
import type { Group } from '../../types/group';

type SidebarProps = {
  isOpen: boolean;
  groups: Group[];
  selectedGroupId: number | null;
  onClose: () => void;
  onCreateGroup: (name: string) => void;
  onSelectGroup: (id: number) => void;
  onDeleteGroup: (id: number) => void;
  onOpenMemories: () => void;
};

export default function Sidebar({
  isOpen,
  groups,
  selectedGroupId,
  onClose,
  onCreateGroup,
  onSelectGroup,
  onDeleteGroup,
  onOpenMemories,
}: SidebarProps) {
  return (
    <>
      {isOpen && <button className="sidebar-backdrop" onClick={onClose} aria-label="メニューを閉じる" />}
      <aside className={`sidebar ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
        <div className="sidebar-header">
          <h2>マップ</h2>
          <button type="button" onClick={onClose} aria-label="閉じる">×</button>
        </div>
        <GroupForm onCreate={onCreateGroup} />
        <GroupList
          groups={groups}
          selectedGroupId={selectedGroupId}
          onSelect={onSelectGroup}
          onDelete={onDeleteGroup}
        />
        <button type="button" onClick={onOpenMemories}>思い出一覧</button>
      </aside>
    </>
  );
}
