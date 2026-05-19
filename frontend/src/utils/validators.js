/** Form validation utilities */

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validateComplaintForm = (data) => {
  const errors = {};

  if (!data.name?.trim()) errors.name = 'Name is required';
  if (!data.email?.trim()) errors.email = 'Email is required';
  else if (!validateEmail(data.email)) errors.email = 'Invalid email format';
  if (!data.title?.trim()) errors.title = 'Complaint title is required';
  else if (data.title.length > 200) errors.title = 'Title cannot exceed 200 characters';
  if (!data.description?.trim()) errors.description = 'Description is required';
  else if (data.description.length > 2000) errors.description = 'Description cannot exceed 2000 characters';
  if (!data.category) errors.category = 'Category is required';
  if (!data.location?.trim()) errors.location = 'Location is required';

  return { isValid: Object.keys(errors).length === 0, errors };
};

export const validateLoginForm = (data) => {
  const errors = {};
  if (!data.email?.trim()) errors.email = 'Email is required';
  else if (!validateEmail(data.email)) errors.email = 'Invalid email format';
  if (!data.password) errors.password = 'Password is required';
  return { isValid: Object.keys(errors).length === 0, errors };
};

export const validateSignupForm = (data) => {
  const errors = {};
  if (!data.name?.trim()) errors.name = 'Name is required';
  if (!data.email?.trim()) errors.email = 'Email is required';
  else if (!validateEmail(data.email)) errors.email = 'Invalid email format';
  if (!data.password) errors.password = 'Password is required';
  else if (data.password.length < 6) errors.password = 'Password must be at least 6 characters';
  return { isValid: Object.keys(errors).length === 0, errors };
};
