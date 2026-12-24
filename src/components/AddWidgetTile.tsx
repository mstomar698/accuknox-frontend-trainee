interface Props {
  onClick: () => void;
}

// The dashed "+ Add Widget" placeholder tile shown in every category.
export default function AddWidgetTile({ onClick }: Props) {
  return (
    <button className="add-widget-tile" onClick={onClick}>
      <span className="plus">+</span> Add Widget
    </button>
  );
}
