import React from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import 'core-js'

import App from './App'
import store from './store'
import { AppContextProvider } from './context/AppContext'

createRoot(document.getElementById('root')).render(
  <AppContextProvider>
    <Provider store={store}>
      <App />
    </Provider>
  </AppContextProvider>
)
