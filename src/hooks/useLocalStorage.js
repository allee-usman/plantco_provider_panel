// hooks/useLocalStorage.js
import { useState, useEffect } from 'react';

/**
 * Custom hook for syncing state with localStorage
 *
 * @param {string} key - localStorage key
 * @param {any} initialValue - Initial value if key doesn't exist
 * @returns {[any, Function]} Current value and setter function
 */
export const useLocalStorage = (key, initialValue) => {
	// Get initial value from localStorage or use provided initial value
	const [storedValue, setStoredValue] = useState(() => {
		try {
			const item = window.localStorage.getItem(key);
			return item ? JSON.parse(item) : initialValue;
		} catch (error) {
			console.error('Error reading from localStorage:', error);
			return initialValue;
		}
	});

	// Update localStorage when value changes
	useEffect(() => {
		try {
			window.localStorage.setItem(key, JSON.stringify(storedValue));
		} catch (error) {
			console.error('Error writing to localStorage:', error);
		}
	}, [key, storedValue]);

	return [storedValue, setStoredValue];
};

// ============================================

// hooks/useOnClickOutside.js
import { useEffect } from 'react';

/**
 * Custom hook to detect clicks outside of a component
 *
 * @param {React.RefObject} ref - Ref to the element
 * @param {Function} handler - Handler to call when clicked outside
 */
export const useOnClickOutside = (ref, handler) => {
	useEffect(() => {
		const listener = (event) => {
			// Do nothing if clicking ref's element or descendent elements
			if (!ref.current || ref.current.contains(event.target)) {
				return;
			}

			handler(event);
		};

		document.addEventListener('mousedown', listener);
		document.addEventListener('touchstart', listener);

		return () => {
			document.removeEventListener('mousedown', listener);
			document.removeEventListener('touchstart', listener);
		};
	}, [ref, handler]);
};
