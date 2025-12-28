// hooks/useAutoSave.js
import { useEffect, useRef } from 'react';
import { useDebounce } from './useDebounce';

/**
 * Custom hook for auto-saving form data
 *
 * @param {any} data - Data to auto-save
 * @param {Function} onSave - Save function
 * @param {number} delay - Debounce delay in milliseconds
 * @param {boolean} enabled - Whether auto-save is enabled
 */
export const useAutoSave = (data, onSave, delay = 2000, enabled = true) => {
	const debouncedData = useDebounce(data, delay);
	const isFirstRender = useRef(true);
	const previousData = useRef(data);

	useEffect(() => {
		// Skip auto-save on first render
		if (isFirstRender.current) {
			isFirstRender.current = false;
			previousData.current = data;
			return;
		}

		// Skip if auto-save is disabled
		if (!enabled) return;

		// Skip if data hasn't changed
		if (
			JSON.stringify(previousData.current) === JSON.stringify(debouncedData)
		) {
			return;
		}

		// Save the data
		if (debouncedData && onSave) {
			onSave(debouncedData);
			previousData.current = debouncedData;
		}
	}, [debouncedData, onSave, enabled]);
};

// ============================================

// hooks/useMediaUpload.js
import { useState, useCallback } from 'react';

/**
 * Custom hook for handling media uploads
 *
 * @param {Object} options - Upload options
 * @returns {Object} Upload utilities
 */
export const useMediaUpload = (options = {}) => {
	const {
		maxSize = 5 * 1024 * 1024, // 5MB default
		acceptedFormats = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'],
		maxFiles = 10,
		onUpload = null,
	} = options;

	const [files, setFiles] = useState([]);
	const [previews, setPreviews] = useState([]);
	const [errors, setErrors] = useState([]);
	const [uploading, setUploading] = useState(false);
	const [uploadProgress, setUploadProgress] = useState({});

	/**
	 * Validate a single file
	 * @param {File} file - File to validate
	 * @returns {string|null} Error message or null if valid
	 */
	const validateFile = useCallback(
		(file) => {
			if (file.size > maxSize) {
				const sizeMB = (maxSize / 1024 / 1024).toFixed(1);
				return `File "${file.name}" exceeds maximum size of ${sizeMB}MB`;
			}

			if (!acceptedFormats.includes(file.type)) {
				return `File "${
					file.name
				}" has unsupported format. Accepted: ${acceptedFormats.join(', ')}`;
			}

			return null;
		},
		[maxSize, acceptedFormats]
	);

	/**
	 * Generate preview for image file
	 * @param {File} file - Image file
	 * @returns {Promise<string>} Preview URL
	 */
	const generatePreview = useCallback((file) => {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();

			reader.onload = (e) => {
				resolve(e.target.result);
			};

			reader.onerror = () => {
				reject(new Error('Failed to read file'));
			};

			reader.readAsDataURL(file);
		});
	}, []);

	/**
	 * Add files for upload
	 * @param {FileList|File[]} newFiles - Files to add
	 */
	const addFiles = useCallback(
		async (newFiles) => {
			const fileArray = Array.from(newFiles);
			const validationErrors = [];
			const validFiles = [];
			const newPreviews = [];

			// Validate files
			for (const file of fileArray) {
				const error = validateFile(file);

				if (error) {
					validationErrors.push(error);
				} else {
					validFiles.push(file);

					// Generate preview for images
					try {
						const preview = await generatePreview(file);
						newPreviews.push(preview);
					} catch (err) {
						console.error('Failed to generate preview:', err);
						newPreviews.push(null);
					}
				}
			}

			// Check max files limit
			if (files.length + validFiles.length > maxFiles) {
				validationErrors.push(`Maximum ${maxFiles} files allowed`);
				setErrors(validationErrors);
				return;
			}

			// Update state
			setFiles((prev) => [...prev, ...validFiles]);
			setPreviews((prev) => [...prev, ...newPreviews]);
			setErrors(validationErrors);
		},
		[files.length, maxFiles, validateFile, generatePreview]
	);

	/**
	 * Remove a file by index
	 * @param {number} index - File index
	 */
	const removeFile = useCallback((index) => {
		setFiles((prev) => prev.filter((_, i) => i !== index));
		setPreviews((prev) => prev.filter((_, i) => i !== index));

		// Clear progress for this file
		setUploadProgress((prev) => {
			const newProgress = { ...prev };
			delete newProgress[index];
			return newProgress;
		});
	}, []);

	/**
	 * Clear all files
	 */
	const clearFiles = useCallback(() => {
		setFiles([]);
		setPreviews([]);
		setErrors([]);
		setUploadProgress({});
	}, []);

	/**
	 * Upload files
	 * @returns {Promise<string[]>} Uploaded file URLs
	 */
	const uploadFiles = useCallback(async () => {
		if (!onUpload || files.length === 0) {
			return [];
		}

		setUploading(true);
		setErrors([]);

		try {
			const urls = await onUpload(files, (index, progress) => {
				setUploadProgress((prev) => ({
					...prev,
					[index]: progress,
				}));
			});

			// Clear files after successful upload
			clearFiles();

			return urls;
		} catch (error) {
			console.error('Upload failed:', error);
			setErrors([error.message || 'Upload failed']);
			throw error;
		} finally {
			setUploading(false);
		}
	}, [files, onUpload, clearFiles]);

	return {
		// State
		files,
		previews,
		errors,
		uploading,
		uploadProgress,

		// Methods
		addFiles,
		removeFile,
		clearFiles,
		uploadFiles,

		// Computed
		hasFiles: files.length > 0,
		fileCount: files.length,
		canAddMore: files.length < maxFiles,
	};
};
