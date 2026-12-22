import Image from 'next/image';
import type { CommentMemoryProps } from '../../types/group';


export default function CommentMemory({ src, comment }: CommentMemoryProps) {
  return (
    <div className="comment-memory">
      <Image src={src} alt={comment} width={200} height={200} />
      <p>{comment}</p>
    </div>
  )
}
