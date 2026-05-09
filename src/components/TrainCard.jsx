import { Link } from 'react-router-dom';
import styles from './TrainCard.module.css';

const TrainCard = ({ train }) => {
  return (
    <div className={styles.card}>
      <div className={styles.routeInfo}>
        <div className={styles.number}>Потяг № {train.number}</div>
        <div className={styles.cities}>
          {train.from} &rarr; {train.to}
        </div>
        <div className={styles.timeInfo}>
          Відправлення: {train.departureDate} о {train.departureTime} | Тривалість: {train.duration}
        </div>
      </div>
      
      <div className={styles.action}>
        <div className={styles.price}>від {train.price} грн</div>
        {/* Кнопка-посилання на маршрут бронювання конкретного потяга */}
        <Link to={`/booking/${train.id}`} className={styles.bookBtn}>
          Вибрати місця
        </Link>
      </div>
    </div>
  );
};

export default TrainCard;