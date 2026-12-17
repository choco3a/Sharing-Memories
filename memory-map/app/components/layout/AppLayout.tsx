'use client';

import { useState } from 'react';
import Sidebar from './Sidebar';
import MainContent from './MainContent';
import type { Group } from '../../types/group';

type AppLayoutProps = {
  children: React.ReactNode;
  groups: Group[];
  selectedGroupId: number | null;
  onCreateGroup: (name: string) => void;
  onSelectGroup: (id: number) => void;
  onDeleteGroup: (id: number) => void;
  onOpenMemories: () => void;
};

export default function AppLayout({
  children,
  groups,
  selectedGroupId,
  onCreateGroup,
  onSelectGroup,
  onDeleteGroup,
  onOpenMemories,
}: AppLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="app-layout">
      <button
        type="button"
        className="menu-button"
        onClick={() => setIsSidebarOpen(true)}
        aria-label="メニューを開く"
      >
        ☰
      </button>
      <Sidebar
        isOpen={isSidebarOpen}
        groups={groups}
        selectedGroupId={selectedGroupId}
        onClose={() => setIsSidebarOpen(false)}
        onCreateGroup={onCreateGroup}
        onSelectGroup={(id) => {
          onSelectGroup(id);
          setIsSidebarOpen(false);
        }}
        onDeleteGroup={onDeleteGroup}
        onOpenMemories={() => {
          onOpenMemories();
          setIsSidebarOpen(false);
        }}
      />
      <MainContent>{children}</MainContent>
    </div>
  );
}
