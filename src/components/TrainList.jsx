import { useState } from 'react';
import TrainCard from './TrainCard';
import { trains } from '../data/trains';
import styles from './TrainList.module.css';

const TrainList = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Логіка фільтрації за містом відправлення, прибуття або номером потяга
  const filteredTrains = trains.filter((train) => {
    const query = searchQuery.toLowerCase();
    return (
      train.from.toLowerCase().includes(query) ||
      train.to.toLowerCase().includes(query) ||
      train.number.toLowerCase().includes(query)
    );
  });

  return (
    <div className={styles.container}>
      <div className={styles.searchBox}>
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Пошук за містом або номером потяга..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div>
        {filteredTrains.length > 0 ? (
          filteredTrains.map((train) => (
            <TrainCard key={train.id} train={train} />
          ))
        ) : (
          <div className={styles.noResults}>
            За вашим запитом потягів не знайдено. Спробуйте змінити критерії пошуку.
          </div>
        )}
      </div>
    </div>
  );
};

export default TrainList;