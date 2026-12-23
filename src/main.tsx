import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { IconContext } from 'react-icons';

import Plecotus from './app/PlecotusApp';
import ErrorPage from './app/pages/ErrorPage';
import Home from './app/pages/Home';
import Quiz from './app/pages/MainQuiz';
import Counting from './app/pages/Counting';
import Learn from './app/pages/Learn';
import Species from './app/pages/Species';
import About from './app/pages/About';
import PlecotusProvider from './context/PlecotusAppContext';
import QuizAppContext from './context/QuizAppContext';

import { NORMAL, DEFAULT_TOTAL, DEFAULT_CHOICES } from './utils/constants';

import './styles/styles.css';
import './registerServiceWorker.ts';

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Plecotus />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: '/',
          element: <Home />,
        },
        {
          path: '/quiz',
          element: <Quiz />,
        },
        {
          path: '/counting',
          element: <Counting />,
        },
        {
          path: '/learn',
          element: <Learn />,
        },
        {
          path: '/species/:species',
          element: <Species />,
        },
        {
          path: '/about',
          element: <About />,
        },
      ],
    },
  ],
  {
    future: {
      v7_relativeSplatPath: true,
      v7_normalizeFormMethod: true,
      v7_partialHydration: true,
      v7_fetcherPersist: true,
    },
  },
);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PlecotusProvider>
      <QuizAppContext
        selectToAnswerMode={true}
        nbChoices={DEFAULT_CHOICES}
        display={NORMAL}
        totalQuestions={DEFAULT_TOTAL}
      >
        {/* Icons are decorative by default */}
        <IconContext.Provider value={{ attr: { 'aria-hidden': 'true' } }}>
          <RouterProvider
            router={router}
            future={{
              v7_startTransition: true,
            }}
          />
        </IconContext.Provider>
      </QuizAppContext>
    </PlecotusProvider>
  </React.StrictMode>,
);
