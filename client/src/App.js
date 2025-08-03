
import './styles/App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// Import components
import Main from './pages/quiz/Main';
import Quiz from './pages/quiz/Quiz';
import Result from './pages/quiz/Result';
import NasaPicture from './pages/NasaPicture';  // ✅ new import

// React routes
const router = createBrowserRouter([
  {
    path: '/',
    element: <Main />
  },
  {
    path: '/quiz',
    element: <Quiz />
  },
  {
    path: '/result',
    element: <Result />
  },
  {
    path: '/nasa',
    element: <NasaPicture />   // ✅ new route
  }
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
