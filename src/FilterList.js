import { useState } from 'react';

function FilterList({ items, render }) {
  const [search, setSearch] = useState('');

  const filtered = items.filter(item =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {render(filtered)}
    </div>
  );
}

export default FilterList;