"use client";

import { useEffect, useState, useMemo } from "react";

type Advocate = {
  id?: number;
  firstName: string;
  lastName: string;
  city: string;
  degree: string;
  specialties: string[];
  yearsOfExperience: number;
  phoneNumber: number;
};

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    const fetchAdvocates = async () => {
      try {
        console.log("fetching advocates...");
        const response = await fetch("/api/advocates");
        const jsonResponse = await response.json();
        setAdvocates(jsonResponse.data);
      } catch (error) {
        console.error("Failed to fetch advocates:", error);
      }
    };

    fetchAdvocates();
  }, []);
  
  const filteredAdvocates: Advocate[] = useMemo(() => {
    if (searchTerm === '') {
      return advocates;
    }
    return advocates.filter((advocate) => {
      return (
        advocate.firstName.toLowerCase().includes(searchTerm) ||
        advocate.lastName.toLowerCase().includes(searchTerm) ||
        advocate.city.toLowerCase().includes(searchTerm) ||
        advocate.degree.toLowerCase().includes(searchTerm) ||
        advocate.specialties.some(specialty => specialty.toLowerCase().includes(searchTerm)) ||
        advocate.yearsOfExperience.toString().includes(searchTerm)
      );
    });
  }, [advocates, searchTerm]);

  const resetSearch = () => {
    console.log("resetting search...");
    console.log(advocates);
    setSearchTerm('');
  };
  
  const classNames = ['First Name', 'Last Name', 'City', 'Degree', 'Specialties', 'Years of Experience', 'Phone Number'];
  const CELL_STYLES = "px-6 py-4 whitespace-nowrap text-sm";

  return (
    <main className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Solace Advocates</h1>
      
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
        <h2 className="text-lg font-semibold mb-4">Search</h2>
        <p className="text-sm mb-3">
          Searching for: <span className="font-medium text-blue-600">{searchTerm || '(all advocates)'}</span>
        </p>
        <div className="flex gap-3">
          <input 
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
            placeholder="Search by name, city, degree, or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
          />
          <button 
            onClick={resetSearch}
            className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition-colors"
          >
            Reset Search
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              {classNames.map((className) => (
                <th key={className} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{className}</th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
          {filteredAdvocates.map((advocate, index) => {
            return (
              <tr key={advocate.id || index} className="hover:bg-gray-50 transition-colors">
                <td className={CELL_STYLES}>{advocate.firstName}</td>
                <td className={CELL_STYLES}>{advocate.lastName}</td>
                <td className={CELL_STYLES}>{advocate.city}</td>
                <td className={CELL_STYLES}>{advocate.degree}</td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex flex-wrap gap-1">
                    {advocate.specialties.map((s, idx) => (
                      <span key={idx} className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{s}</span>
                    ))}
                  </div>
                </td>
                <td className={CELL_STYLES}>{advocate.yearsOfExperience}</td>
                <td className={CELL_STYLES}>{advocate.phoneNumber}</td>
              </tr>
            );
          })}
          </tbody>
        </table>
      </div>
    </main>
  );
}
