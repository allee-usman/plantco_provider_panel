// hooks/useDebounce.js
import { useState, useEffect } from 'react';

/**
 * Custom hook for debouncing values
 * Delays updating the value until after the specified delay
 *
 * @param {any} value - Value to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {any} Debounced value
 */
export const useDebounce = (value, delay = 500) => {
	const [debouncedValue, setDebouncedValue] = useState(value);

	useEffect(() => {
		// Set up the timeout
		const handler = setTimeout(() => {
			setDebouncedValue(value);
		}, delay);

		// Cleanup function - cancels the timeout if value changes
		return () => {
			clearTimeout(handler);
		};
	}, [value, delay]);

	return debouncedValue;
};

// ============================================

// hooks/useFormValidation.js
import { useState, useCallback } from 'react';

/**
 * Custom hook for form validation
 *
 * @param {Object} initialValues - Initial form values
 * @param {Function} validate - Validation function that returns errors object
 * @returns {Object} Form validation utilities
 */
export const useFormValidation = (initialValues, validate) => {
	const [values, setValues] = useState(initialValues);
	const [errors, setErrors] = useState({});
	const [touched, setTouched] = useState({});
	const [isSubmitting, setIsSubmitting] = useState(false);

	/**
	 * Handle field change
	 * @param {string} name - Field name
	 * @param {any} value - Field value
	 */
	const handleChange = useCallback(
		(name, value) => {
			setValues((prev) => ({ ...prev, [name]: value }));

			// Clear error when user starts typing
			if (errors[name]) {
				setErrors((prev) => {
					const newErrors = { ...prev };
					delete newErrors[name];
					return newErrors;
				});
			}
		},
		[errors]
	);

	/**
	 * Handle field blur
	 * @param {string} name - Field name
	 */
	const handleBlur = useCallback(
		(name) => {
			setTouched((prev) => ({ ...prev, [name]: true }));

			// Validate field on blur
			if (validate) {
				const fieldValue = { [name]: values[name] };
				const fieldErrors = validate(fieldValue);

				if (fieldErrors[name]) {
					setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
				}
			}
		},
		[values, validate]
	);

	/**
	 * Validate entire form
	 * @returns {boolean} True if valid, false otherwise
	 */
	const validateForm = useCallback(() => {
		if (!validate) return true;

		const formErrors = validate(values);
		setErrors(formErrors);

		// Mark all fields as touched
		const allTouched = Object.keys(values).reduce((acc, key) => {
			acc[key] = true;
			return acc;
		}, {});
		setTouched(allTouched);

		return Object.keys(formErrors).length === 0;
	}, [values, validate]);

	/**
	 * Handle form submission
	 * @param {Function} onSubmit - Submit handler
	 */
	const handleSubmit = useCallback(
		async (onSubmit) => {
			setIsSubmitting(true);

			const isValid = validateForm();

			if (isValid && onSubmit) {
				try {
					await onSubmit(values);
				} catch (error) {
					console.error('Form submission error:', error);
				}
			}

			setIsSubmitting(false);
		},
		[values, validateForm]
	);

	/**
	 * Reset form to initial values
	 */
	const resetForm = useCallback(() => {
		setValues(initialValues);
		setErrors({});
		setTouched({});
		setIsSubmitting(false);
	}, [initialValues]);

	/**
	 * Set multiple field values at once
	 * @param {Object} newValues - New values object
	 */
	const setFieldValues = useCallback((newValues) => {
		setValues((prev) => ({ ...prev, ...newValues }));
	}, []);

	/**
	 * Set a specific field error
	 * @param {string} name - Field name
	 * @param {string} error - Error message
	 */
	const setFieldError = useCallback((name, error) => {
		setErrors((prev) => ({ ...prev, [name]: error }));
		setTouched((prev) => ({ ...prev, [name]: true }));
	}, []);

	/**
	 * Check if a field has an error and has been touched
	 * @param {string} name - Field name
	 * @returns {boolean}
	 */
	const hasError = useCallback(
		(name) => {
			return touched[name] && !!errors[name];
		},
		[touched, errors]
	);

	/**
	 * Get error message for a field
	 * @param {string} name - Field name
	 * @returns {string|undefined}
	 */
	const getError = useCallback(
		(name) => {
			return touched[name] ? errors[name] : undefined;
		},
		[touched, errors]
	);

	return {
		// State
		values,
		errors,
		touched,
		isSubmitting,

		// Methods
		handleChange,
		handleBlur,
		handleSubmit,
		validateForm,
		resetForm,
		setValues: setFieldValues,
		setFieldError,
		hasError,
		getError,
	};
};
