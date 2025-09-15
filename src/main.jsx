import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Offers from './components/Offers.jsx'
import SignIn from './components/SignIn.jsx'
import Body from './components/Body.jsx'

const appRouter = createBrowserRouter([
  {
    path:'/',
    element: <App />,
    children: [
      {path:'/', element: <Body />},
      {path:'/offers', element: <Offers />},
      {path:'/signIn', element: <SignIn />},
      // {path:'/help', element: <Offers />}
    ]
  },
  
 ])

createRoot(document.getElementById('root')).render(
  <RouterProvider router={appRouter} />
)
