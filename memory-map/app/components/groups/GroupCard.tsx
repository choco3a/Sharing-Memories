import type { Group } from '../../types/group';

type GroupCardProps = {
  group: Group;
  isSelected: boolean;
  onDelete: (id: number) => void;
  onSelect: () => void;
};

export default function GroupCard({ group, isSelected, onDelete, onSelect }: GroupCardProps) {
  return (
    <div className="group-card">
      <button
        type="button"
        className={isSelected ? 'active-tab' : ''}
        onClick={onSelect}
        aria-pressed={isSelected}
      >
        {group.name}
      </button>
      <button type="button" onClick={() => onDelete(group.id)} aria-label={`${group.name}を削除`}>
        削除
      </button>
    </div>
  );
}
