import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './styles/index.css';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
// Redux Persist için gerekli import
import { PersistGate } from 'redux-persist/integration/react'; // <-- YENİ İMPORT
// store.js dosyasından hem store hem de persistor'ı import ediyoruz
import { store, persistor } from './redux/store'; // <-- İMPORT GÜNCELLENDİ
import { setupTokenInterceptor } from './utils/api';

// Diğer importlar (Store, Router vb.) burada yer alır

setupTokenInterceptor(store);

ReactDOM.createRoot(document.getElementById('root')).render(
<React.StrictMode>
    <Provider store={store}>
      {/* PersistGate, verilerin localStorage'dan çekilmesini bekler. */}
      {/* loading={null}, yükleme sırasında hiçbir şey gösterme demektir. */}
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </PersistGate> {/* <-- PersistGate doğru yere eklendi */}
    </Provider>
  </React.StrictMode>
);