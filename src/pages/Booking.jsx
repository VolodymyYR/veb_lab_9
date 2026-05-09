import { useParams } from 'react-router-dom';

const Booking = () => {
  const { trainId } = useParams();

  return (
    <div>
      <h1>Бронювання квитків для потяга: {trainId}</h1>
    </div>
  );
};

export default Booking;