import React, { useState, useEffect } from 'react';
import { itemService } from '../services/itemService';


function Table({ onRemove, refreshTrigger, onUpdate }) {  // Added: Accept onRemove prop and refresh trigger from LostAndFound

  const[searchQuery,setSearchQuery] = useState('');
  const[filteredItems,setFilteredItems] = useState([]);
  const[allItems, setAllItems] = useState([]);
  const[loading, setLoading] = useState(true);
  const[error, setError] = useState(null);

  // Fetch items on component mount and when refreshTrigger changes
  useEffect(() => {
    fetchItems();
  }, [refreshTrigger]);

  const fetchItems = async () => {
    try {
      setLoading(true);
      const data = await itemService.getAllItems();
      setAllItems(data);
      setFilteredItems(data);
      setError(null);
    } catch (err) {
      setError('Failed to load items');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e) =>{
    e.preventDefault();
    const result = allItems.filter((item) => item.name.toLowerCase().includes(searchQuery.toLowerCase()));

    setFilteredItems(result);
  }
  const handleSearch = (e) => { 
    setSearchQuery(e.target.value);
  };

  

    function createList(items, index) {
        return (
            <tr key={items.id} className=''>  
                <th>{index + 1}</th>
                <td>{items.name}</td>
                <td>{items.description}</td>
                <td>{new Date(items.date).toLocaleDateString()}</td>
                <td>{items.status}</td>
                <td>
                    {/* Added: onClick to call onRemove with the item */}
                    <button 
                        className='deleteButton btn rounded-full border-0' 
                        onClick={() => onRemove(items)}  // Pass the full item object
                    >
                        Remove
                    </button>

                    <button 
                        className='updateButton btn rounded-full border-0' 
                        onClick={() => onUpdate(items)}  // Pass the full item object
                    >
                        Update
                    </button>
                </td>
            </tr>
        );
    }

    return (
        <div>
            <div className="cont w-full rounded-2xl">
                <div className="searchContainer w-full h-20 rounded-2xl">
                    <form className="max-w-md mx-auto">
                       
                        <label htmlFor="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">Search</label>
                        
                        <div className="relative">
                            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                                </svg>
                            </div>
                            <input type="search" id="default-search" className="block w-full p-4 ps-10 text-sm text-black border border-gray-200 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 bg-gray-200 border-gray-600 placeholder-gray-400 text-black focus:ring-blue-500 focus:border-blue-500" placeholder="Search lost items..." required
                            value={searchQuery}
                             onChange={handleSearch}/>
                            <button type="submit" className="text-white absolute end-2.5 bottom-2.5 bg-blue-900 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800" onClick={handleSearchSubmit}>
                              Search</button>
                        </div>
                    </form>
                </div>
                <div className="itemsContainer w-full h-100 bg-gray-100 rounded-2xl overflow-y-auto mb-5">
                    {loading && <p className="p-4 text-center">Loading items...</p>}
                    {error && <p className="p-4 text-center text-red-500">{error}</p>}
                    {!loading && !error && (
                      <div className="overflow-x-auto">
                        <table className="table bg-gray-100 relative">
                            {/* head */}
                            <thead className='sticky top-0'>
                                <tr>
                                    <th></th>
                                    <th>Name</th>
                                    <th>Description</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* row 1 */}
                                {filteredItems.map((item, index) => (
                                    createList(item, index)
                                ))}
                            </tbody>
                        </table>
                    </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Table;