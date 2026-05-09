import TrainList from '../components/TrainList';

const Home = () => {
  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Пошук рейсів</h1>
      <TrainList />
    </div>
  );
};

export default Home;