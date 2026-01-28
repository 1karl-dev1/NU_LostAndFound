import React, { useState, useEffect } from 'react';

function ModalForm({ isOpen, onClose, mode, onSubmit, item }) {  // Fixed: Destructured props correctly

   const [formData, setFormData] = useState({
       name: '',
       description: '',
       date: '',
       status: 'Lost'
   });

   useEffect(() => {
       if (item && isOpen) {
           // Convert date to YYYY-MM-DD format for date input
           let formattedDate = item.date || '';
           if (formattedDate && typeof formattedDate === 'string') {
               formattedDate = formattedDate.split('T')[0]; // Convert "2025-07-08T16:00:00.000Z" to "2025-07-08"
           }
           
           setFormData({
               name: item.name || '',
               description: item.description || '',
               date: formattedDate,
               status: item.status || 'Lost'
           });
       } else if (isOpen && mode === 'add') {
           setFormData({
               name: '',
               description: '',
               date: new Date().toISOString().split('T')[0],
               status: 'Lost'
           });
       }
   }, [item, isOpen, mode]);

   const getTitle = () => {
        switch(mode){
            case 'add':
                return "Add Item";
            case 'edit':
                return "Edit Item";
            case 'remove':
                return "Remove Item";
            default:
                return "Item Details";
        }};

     const getButton = () => {
        switch(mode){
            case 'add':
                return "Add Item";
            case 'edit':
                return "Edit Item";
            case 'remove':
                return "Remove";
            default:
                return "Error";
        }};

     const handleInputChange = (e) => {
         const { name, value } = e.target;
         setFormData(prev => ({
             ...prev,
             [name]: value
         }));
         
         // Update parent item state if in edit/add mode
         if (mode !== 'remove') {
             // This will be handled by parent's submit handler
         }
     };
    
    return (
        <>
            {/* Open the modal using document.getElementById('ID').showModal() method */}
            <dialog id="my_modal_1" className="modal" open={isOpen}>
                <div className="modal-box">
                    <h3 className="font-bold text-lg">{getTitle()}</h3>
                    {mode === 'remove' && item && (
                        <p className="text-sm text-gray-600 mt-2">Are you sure you want to remove <span className="font-bold text-red-600">{item.name}</span>?</p>
                    )}
                    
                    <div className="modal-action">
                        <div className='mt-4 pt-0 w-full flex justify-center'>
                     <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
                            <legend className="fieldset-legend">Item details</legend>

                            <label className="label">Item Name</label>
                            <input 
                                type="text" 
                                className="input" 
                                placeholder="Ex: Iphone 11"
                                name="name"
                                value={formData.name}
                                onChange={handleInputChange}
                                readOnly={mode === 'remove'}
                            />

                            <label className="label">Description</label>
                            <input 
                                type="text" 
                                className="input" 
                                placeholder="Brief description"
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                readOnly={mode === 'remove'}
                            />

                            <label className="label">Date</label>
                           <input 
                               type="date" 
                               className="input"
                               name="date"
                               value={formData.date}
                               onChange={handleInputChange}
                               readOnly={mode === 'remove'}
                           />

                            <label className="label">Status</label>
                            <select 
                                className="select select-bordered"
                                name="status"
                                value={formData.status}
                                onChange={handleInputChange}
                                disabled={mode === 'remove'}
                            >
                                <option value="Lost">Lost</option>
                                <option value="Found">Found</option>
                            </select>
                            </fieldset>
                            </div>
                        <form method="dialog">
                            {/* Updated button to call onSubmit and then close */}
                           
                            
                        </form>
                       
                    </div>
                    
                    <div className="buttonContainer w-full flex justify-end gap-2">
                        <button 
                            className="btn btn-ghost" 
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                        <button 
                            className={`btn ${mode === 'remove' ? 'btn-error' : ''}`}
                            onClick={(e) => {
                                e.preventDefault();
                                
                                // Pass formData to parent through onSubmit
                                onSubmit(formData);
                                onClose();           // Close the modal
                            }}
                        >
                           {getButton()}
                        </button>
                    </div>
                </div>
            </dialog>
        </>
    );
}

export default ModalForm;