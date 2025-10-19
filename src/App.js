import React, { Suspense, useEffect } from 'react'
import {  HashRouter, Route, Routes } from 'react-router-dom'
import { useSelector } from 'react-redux'

import { CSpinner, useColorModes } from '@coreui/react'
import './scss/style.scss'
import './scss/examples.scss'
import ProtectedRoute from './components/ProtectRoute'
import { useApp } from './context/AppContext'
import { ToastContainer } from 'react-toastify'

// Containers
const DefaultLayout = React.lazy(() => import('./layout/DefaultLayout'))

// Pages
const Login = React.lazy(() => import('./views/pages/login/Login'))
const Register = React.lazy(() => import('./views/pages/register/Register'))
const Page404 = React.lazy(() => import('./views/pages/page404/Page404'))
const Page500 = React.lazy(() => import('./views/pages/page500/Page500'))

const App = () => {
  const { isColorModeSet, setColorMode } = useColorModes('coreui-free-react-admin-template-theme')
  const storedTheme = useSelector((state) => state.theme)
  const { user } = useApp()

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.href.split('?')[1])
    const theme = urlParams.get('theme') && urlParams.get('theme').match(/^[A-Za-z0-9\s]+/)[0]
    if (theme) {
      setColorMode(theme)
    }

    if (isColorModeSet()) {
      return
    }

    setColorMode(storedTheme)
  }, [])

  return (
    <HashRouter>
      <Suspense
        fallback={
          <div className="mt-5 text-center">
            <CSpinner color="primary" variant="grow" />
          </div>
        }
      >
        <ToastContainer />
        <Routes>
          {/* Login Route - Always accessible */}
          <Route exact path="/login" name="Login Page" element={<Login user={user} />} />

          {/* Protected Home Route */}
          <Route
            path="/*"
            name="Home"
            element={
              <ProtectedRoute user={user}>
                <DefaultLayout />
              </ProtectedRoute>
            }
          />

          {/* Error Pages */}
          <Route exact path="/500" name="Page 500" element={<Page500 />} />
          <Route exact path="*" name="Page 404" element={<Page404 />} />
        </Routes>
      </Suspense>
    </HashRouter>
  )
}

export default App
