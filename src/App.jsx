
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Layout from './componants/Layout/Layout'
import Home from './componants/Home/Home';
import About from './componants/About/About';
import Portfolio from './componants/Portfolio/Portfolio';
import Contact from './componants/Contact/Contact';
import Notfound from './componants/Notfound/Notfound';

function App() {
  const router = createBrowserRouter([
    {
      path: '/', element: <Layout />, children: [
        { index: true, element: <Home /> },
        { path: 'about', element: <About /> },
        { path: 'portfolio', element: <Portfolio /> },
        { path: 'contact', element: <Contact /> },
        { path: '/*', element: <Notfound /> },
      ]
    }
  ]);
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App
