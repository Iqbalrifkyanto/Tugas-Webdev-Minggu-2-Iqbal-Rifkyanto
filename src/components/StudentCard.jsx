import React, { useState } from 'react';

function StudentCard({ name, nim, dob, hobby }) {
  const [showHobby, setShowHobby] = useState(false);

  const toggleHobby = () => {
    setShowHobby(prev => !prev);
  };

  return (
    <div className="w-80 bg-white shadow-xl rounded-xl m-4 p-5 border-t-4 border-indigo-500">
      <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
        Kartu Mahasiswa
      </div>
      
      <h2 className="mt-1 text-xl leading-tight font-bold text-gray-900">{name}</h2>
      
      <p className="mt-2 text-gray-500">NIM: {nim}</p>
      <p className="text-gray-500">Tgl. Lahir: {dob}</p>
      
      {}
      {showHobby && (
        <div className="mt-4 p-3 bg-indigo-50 border-l-4 border-indigo-400 text-indigo-700">
          <span className="font-semibold">Hobi:</span> {hobby}
        </div>
      )}
      
      <button
        onClick={toggleHobby}
        className="mt-4 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 transition duration-150"
      >
        {showHobby ? 'Sembunyikan Hobi' : 'Tampilkan Hobi'}
      </button>
    </div>
  );
}

export default StudentCard;