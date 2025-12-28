import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { checkAuth } from '../store/slices/authSlice';

const AppInitializer = ({ children }) => {
	const dispatch = useDispatch();
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		dispatch(checkAuth()).finally(() => setLoading(false));
	}, [dispatch]);

	if (loading) {
		return <div className="spinner">Loading...</div>; // Replace with a styled spinner if needed
	}

	return children;
};
export default AppInitializer;
