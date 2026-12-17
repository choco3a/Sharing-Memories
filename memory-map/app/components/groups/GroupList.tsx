import GroupCard from './GroupCard';
import type { Group } from '../../types/group';

type GroupListProps = {
  groups: Group[];
  selectedGroupId: number | null;
  onSelect: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function GroupList({ groups, selectedGroupId, onSelect, onDelete }: GroupListProps) {
  if (groups.length === 0) return <p>グループはまだありません。</p>;

  return (
    <div className="group-list">
      {groups.map((group) => (
        <GroupCard
          key={group.id}
          group={group}
          isSelected={group.id === selectedGroupId}
          onDelete={onDelete}
          onSelect={() => onSelect(group.id)}
        />
      ))}
    </div>
  );
}
