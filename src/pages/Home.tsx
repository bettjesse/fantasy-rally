import HeroSection from '../components/home/HeroSection';
import FeatureCards from '../components/home/FeatureCards';
import Countdown from '../components/home/Countdown';
import CarShowcase from '../components/home/CarShowcase';
import { useAppSelector } from '../store/hooks';

const Home = () => {
  const isAuthenticated = useAppSelector((s) => s.auth.isAuthenticated);

  return (
    <div className="w-full">
      <HeroSection
        title="WRC Fantasy 2027"
        description="Pick 4 drivers and a constructor for every round of the 2027 World Rally Championship, score real WRC points, and beat your friends in private leagues. Free to play."
        ctaButtons={
          isAuthenticated
            ? [{ text: 'Pick your team', link: '/dashboard', variant: 'primary' }]
            : [
                { text: 'Log in', link: '/login', variant: 'outline' },
                { text: 'Register now', link: '/register', variant: 'primary' },
              ]
        }
      />

      <Countdown />

      <CarShowcase />

      <FeatureCards
        features={[
          {
            title: 'Pick your team',
            description: 'Use your $100M budget to pick 4 drivers and 1 constructor for each rally.',
            image: '/images/team-selection.png',
            link: isAuthenticated ? '/dashboard' : '/register',
          },
          {
            title: 'Create and join leagues',
            description: 'Play against friends, family and colleagues with a private invite code.',
            image: '/images/tanak.jpeg',
            link: '/leagues',
          },
          {
            title: 'Real WRC scoring',
            description: 'Overall, Super Sunday and Power Stage points, exactly as in the 2027 championship.',
            image: '/images/sweden.jpeg',
            link: '/rules',
          },
        ]}
      />
    </div>
  );
};

export default Home;
