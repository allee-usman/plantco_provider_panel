// context/ProfileContext.js (Optional - for global profile state)
import React, { createContext, useState, useCallback } from 'react';
import { profileService } from '../services/profileService';

export const ProfileContext = createContext(null);

export const ProfileProvider = ({ children }) => {
	const [profile, setProfile] = useState(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);

	const fetchProfile = useCallback(async (userId) => {
		setLoading(true);
		setError(null);
		try {
			const data = await profileService.getProfile(userId);
			setProfile(data);
			return data;
		} catch (err) {
			setError(err.message);
			throw err;
		} finally {
			setLoading(false);
		}
	}, []);

	const updateProfile = useCallback(async (userId, updates) => {
		try {
			const updatedProfile = await profileService.updateProfile(
				userId,
				updates
			);
			setProfile(updatedProfile);
			return updatedProfile;
		} catch (err) {
			setError(err.message);
			throw err;
		}
	}, []);

	const clearProfile = useCallback(() => {
		setProfile(null);
		setError(null);
	}, []);

	const value = {
		profile,
		loading,
		error,
		fetchProfile,
		updateProfile,
		clearProfile,
	};

	return (
		<ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
	);
};
export default ProfileProvider;
