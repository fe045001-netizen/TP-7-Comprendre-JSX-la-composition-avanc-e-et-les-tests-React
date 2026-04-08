import ButtonWithLogging from './ButtonWithLogging'; 
import ButtonWithTimestamp from './ButtonwithTimestamp';
import DataLoader from './DataLoader';
import FilterList from './FilterList';
import './App.css';

function App() {
  const names = ['Ali', 'Mona', 'Imane'];

  return (
    <div>
      <h1>TP JSX et Composition</h1>

      <h2>Bouton avec Logging</h2>
      <ButtonWithLogging
        label="Cliquer ici"
        onClick={() => alert("Bouton Logging cliqué !")}
      />

      <h2>Bouton avec Timestamp</h2>
      <ButtonWithTimestamp
        label="Bouton avec heure"
        onClick={() => alert("Timestamp !")}
      />

      <h2>Liste avec DataLoader</h2>
      <DataLoader
        render={(data) => (
          <ul>
            {data.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        )}
      />

      <h2>Filtrer une liste</h2>
      <FilterList
        items={names}
        render={(filteredData) => (
          <ul>
            {filteredData.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        )}
      />
    </div>
  );
}

export default App;