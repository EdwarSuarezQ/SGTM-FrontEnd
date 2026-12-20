export const getFieldClassName = (fieldName, errors, touched, baseClassName = 'w-full px-3 py-2 border rounded-md') => {
  const hasError = touched[fieldName] && errors[fieldName];
  const errorClass = hasError ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300';
  return `${baseClassName} ${errorClass}`.trim();
};
