'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import type { Group } from '../../types/group';

export default function GroupDetail() {
  const params = useParams<{ id: string }>();
  const [group, setGroup] = useState<Group | null>(null);

  useEffect(() => {
    const savedGroups = localStorage.getItem('groups');

    if (!savedGroups) return;

    try {
      const groups: Group[] = JSON.parse(savedGroups);
      const foundGroup = groups.find(
        (item) => item.id === Number(params.id)
      );
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setGroup(foundGroup ?? null);
    } catch {
      setGroup(null);
    }
  }, [params.id]);

  if (!group) {
    return (
      <main>
        <h1>グループが見つかりません</h1>
      </main>
    );
  }

  return (
    <main>
      <h1>グループ詳細ページ</h1>
      <p>グループID：{group.id}</p>
      <p>グループ名：{group.name}</p>
    </main>
  );
}