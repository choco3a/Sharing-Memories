import type {Group} from '../types/group';
import Link from 'next/link';

type GroupCardProps = {
  group: Group;
  onDelete: (id: number) => void;
};

function GroupCard({ group, onDelete }: GroupCardProps) {
  return (
    <div>
      <Link href={`/groups/${group.id}`}>
        <h2>{group.name}</h2>
      </Link>

      <button onClick={() => onDelete(group.id)}>
        削除
      </button>
    </div>
  );
};

export default GroupCard;