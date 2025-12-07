export const Loader = ({ size = 6, opacity = 1, className = "" }) => {
  return (
    <div
      className={`w-${size} h-${size} md:w-8 md:h-8 border-4 border-t-4 border-white border-t-transparent rounded-full animate-spin transition-opacity duration-500 ${className}`}
      style={{ opacity: opacity }}
    />
  );
};
