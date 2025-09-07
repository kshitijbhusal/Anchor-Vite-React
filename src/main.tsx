
import { createRoot } from 'react-dom/client'
import './index.css'
import WalletContextProvider from '../utils/WalletContextProvider.tsx'

import App from './App.tsx'

createRoot(document.getElementById('root')!).render(

  
    <WalletContextProvider>
      <App />
    </WalletContextProvider>




)
