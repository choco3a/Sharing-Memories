import Image from 'next/image';
import type{ CommentMemoryProps } from '../../types/group';

export default function AllMemory({ src, comment }: CommentMemoryProps) {
  return (
    <div className="all-memory">
      <Image src={src} alt={comment} width={200} height={200} />
    </div>
  )
}
