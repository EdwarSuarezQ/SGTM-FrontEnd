const ErrorMessage = ({ error, touched }) => {
  if (!touched || !error) return null;

  return (
    <p className="mt-1 text-sm text-red-600">
      {error}
    </p>
  );
};

export default ErrorMessage;
