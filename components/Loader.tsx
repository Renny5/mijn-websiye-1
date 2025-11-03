
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 text-center">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-orange-500"></div>
      <h3 className="text-xl font-semibold text-gray-700">Guru Renny is thinking...</h3>
      <p className="text-gray-500">Whipping up something delicious for you!</p>
    </div>
  );
};

export default Loader;
