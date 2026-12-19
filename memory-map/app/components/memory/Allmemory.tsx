import type{ CommentMemoryProps } from '../../types/group';

export default function AllMemory({ src, comment }: CommentMemoryProps) {
  return (
    <div className="all-memory">
      <img src={src} alt={comment} />
    </div>
  )
}
