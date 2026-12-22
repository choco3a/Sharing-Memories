'use client';

import { useState } from 'react';
import Image from 'next/image';



export default function MemoryAddForm() {

  const [preview, setPreview] = useState<string | null>(null);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if(!file) return;

    setPreview(URL.createObjectURL(file));
  }

  return (
    <form className="memory-add-form">
      <input type="file" accept="image/*" onChange={handleChange} />
      {preview && <Image src={preview} alt="プレビュー" />}
      <input type="text" placeholder="コメントを入力" />
      <div className="memory-add-form-buttons">
        <button type="button">キャンセル</button>
        <button type="submit">追加</button>
      </div>
    </form>
  );
}