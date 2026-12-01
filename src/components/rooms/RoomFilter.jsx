import './RoomComponents.css';

export function RoomFilter({ categories, activeCategory, onSelect }) {
  return (
    <div className="room-filter" role="tablist" aria-label="Room categories">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          role="tab"
          aria-selected={activeCategory === category}
          className={`room-filter__btn ${
            activeCategory === category ? 'is-active' : ''
          }`.trim()}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
