import type { CommentMemoryProps } from '../../types/group';


export default function CommentMemory({ src, comment }: CommentMemoryProps) {
  return (
    <div className="comment-memory">
      <img src={src} alt={comment} />
      <p>{comment}</p>
    </div>
  )
}
