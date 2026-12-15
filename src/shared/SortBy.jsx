import styles from './SortBy.module.css';

function SortBy({
  sortBy,
  sortDirection,
  onSortByChange,
  onSortDirectionChange,
}) {
  return (
    <div className={styles.controls}>
      <label htmlFor="sortBy">Sort by:</label>
      <select
        id="sortBy"
        value={sortBy}
        onChange={(event) =>
          onSortByChange(event.target.value)
        }
      >
        <option value="createdAt">Created At</option>
        <option value="title">Title</option>
      </select>

      <label htmlFor="sortDirection">Order:</label>
      <select
        id="sortDirection"
        value={sortDirection}
        onChange={(event) =>
          onSortDirectionChange(event.target.value)
        }
      >
        <option value="desc">Descending</option>
        <option value="asc">Ascending</option>
      </select>
    </div>
  );
}

export default SortBy;