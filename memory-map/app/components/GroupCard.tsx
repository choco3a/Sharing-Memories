import type {Group} from '../types/group';
import Link from 'next/link';

type GroupCardProps = {
  group: Group;
  onDelete: (id: number) => void;
  onSelect: () => void;
};

function GroupCard({ group, onDelete, onSelect }: GroupCardProps) {
  return (
    <div>
      <button onClick={onSelect}>
        {group.name}
      </button>
      <button onClick={() => onDelete(group.id)}>
        削除
      </button>
    </div>
  );
};

export default GroupCard;