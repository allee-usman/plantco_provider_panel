// src/main.jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store';
import App from './App';
import './index.css';
import AppInitializer from './components/AppInitializer';

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<Provider store={store}>
			<AppInitializer>
				<App />
			</AppInitializer>
		</Provider>
	</StrictMode>
);
