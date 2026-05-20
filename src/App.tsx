
import { useRoutes } from 'react-router-dom';
import routes from './routes/Router';
import '@/assets/style.scss';

function App() {
  const routing = useRoutes(routes);

  return (
    <>
    {routing}
    </>
  )
}

export default App
