import CommentMemory from './commentmemory';
import AllMemory from './Allmemory';
import type { CommentMemoryProps } from '../../types/group';

type MemoryListProps = {
  memories: CommentMemoryProps[];
  view: 'comments' | 'photos';
};

export default function MemoryList({ memories, view }: MemoryListProps) {
  return (
    <div className={view === 'photos' ? 'memory-photos' : 'memory-comments'}>
      {memories.map((memory) => view === 'photos' ? (
        <article className="memory-photo-card" key={`${memory.src}-${memory.comment}`}>
          <AllMemory src={memory.src} comment={memory.comment} />
        </article>
      ) : (
        <article className="memory-comment-card" key={`${memory.src}-${memory.comment}`}>
          <CommentMemory src={memory.src} comment={memory.comment} />
        </article>
      ))}
    </div>
  )
}
