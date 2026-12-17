'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';

type GroupFormProps = {
  onCreate: (name: string) => void;
};

export default function GroupForm({ onCreate }: GroupFormProps) {
  const [groupName, setGroupName] = useState('');

  function submitGroup(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = groupName.trim();
    if (!name) {
      alert('グループ名を入力してください');
      return;
    }
    if (name.length > 15) {
      alert('グループ名は15文字以内で入力してください');
      return;
    }

    onCreate(name);
    setGroupName('');
  }

  return (
    <form className="group-form" onSubmit={submitGroup}>
      <input
        type="text"
        value={groupName}
        maxLength={15}
        onChange={(event) => setGroupName(event.target.value)}
        placeholder="グループ名を入力"
        aria-label="グループ名"
      />
      <button type="submit">+ グループを作成</button>
    </form>
  );
}
