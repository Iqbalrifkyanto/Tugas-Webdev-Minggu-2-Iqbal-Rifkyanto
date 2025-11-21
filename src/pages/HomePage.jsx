import StudentCard from '../components/StudentCard';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        Kartu Nama Mahasiswa
      </h1>
      
      {}
      <div className="mb-10">
        <Link 
          to="/calculator"
          className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-lg hover:bg-green-700 transition duration-150"
        >
          Buka Kalkulator &rarr;
        </Link>
      </div>

      <div className="flex flex-wrap justify-center">
        {}
        <StudentCard  
          name="Faruq Haniyya Siddik" 
          nim="101012400190" 
          dob="31 Agustus 2006" 
          hobby="Bermain Futsal" 
        />
        <StudentCard  
          name="Iqbal Rifkyanto" 
          nim="101012400072" 
          dob="07 Juli 2006" 
          hobby="Hiking" 
        />
        <StudentCard  
          name="Dea Rizky Ananda" 
          nim="102022400352" 
          dob="06 Maret 2005" 
          hobby="Baca Buku" 
        />
        {}
      </div>
    </div>
  );
}

export default HomePage;