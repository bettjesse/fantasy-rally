import PageContainer from '../components/common/PageContainer';
import LinkButton from '../components/common/LinkButton';

const NotFound = () => (
  <PageContainer title="Page not found" subtitle="That stage isn't on the itinerary.">
    <LinkButton to="/">Back to home</LinkButton>
  </PageContainer>
);

export default NotFound;
