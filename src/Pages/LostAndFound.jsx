import React, { useState } from "react";  // Added useState import
import Table from "../Components/Table";
import { FaHouseChimney } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
import ModalForm from '../Components/ModalForm';
import { itemService } from '../services/itemService';

function LostAndFound({ onOpen }) {  // onOpen prop is kept (in case it's used elsewhere), but we'll use handleOpen for the button
    const navigate = useNavigate();

    // Moved useState declarations outside of any function, at the component level
    const [isOpen, setIsOpen] = useState(false);
    const [modalMode, setModalMode] = useState('add');
    const [selectedItem, setSelectedItem] = useState(null);  // Added: To store the item being removed/edited
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [refreshTable, setRefreshTable] = useState(false);

    function handleContainerClick() {
        navigate('/', { viewTransition: true });
    }

    const handleOpen = (mode, item = null) => {  // Updated: Accept an optional item for context
        setModalMode(mode);  // Set the mode (e.g., 'add', 'edit', or 'remove')
        setSelectedItem(item);  // Store the selected item (for remove/edit)
        setIsOpen(true);     // Open the modal
    };

    const handleSubmit = async (formData) => {
        try {
            setLoading(true);
            setError(null);

            if (modalMode === "add") {
                await itemService.createItem({
                    name: formData.name,
                    description: formData.description,
                    date: formData.date,
                    status: formData.status
                });
               
            } else if (modalMode === "edit") {
                await itemService.updateItem(selectedItem.id, {
                    name: formData.name,
                    description: formData.description,
                    date: formData.date,
                    status: formData.status
                });
                
            } else if (modalMode === "remove") {
                await itemService.deleteItem(selectedItem.id);
                alert("Item removed successfully!");
            }
            
            setRefreshTable(!refreshTable);  // Trigger table refresh
            setIsOpen(false);
        } catch (err) {
            setError(err.message || "An error occurred");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    // Added: Callback for remove action, to be passed to Table
    const handleRemove = (item) => {
        handleOpen('remove', item);  // Open modal in 'remove' mode with the item
    };

    const handleUpdate = (item) => {
        handleOpen('edit', item);  // Open modal in 'edit' mode with the item
    }

    return (
        <>
            <div className="mb-10">
                <div className="homeContainer px-10 lg:px-50 h-full w-full bg-black-200">
                    <div className="topContainer flex items-bottom mb-5 gap-2 cursor-pointer" onClick={handleContainerClick}>
                        <FaHouseChimney className='text-2xl' />
                        <h1>Lost & Found</h1>
                    </div>
                    <div className="underline h-0.5 bg-gray-300 mb-10"></div>
                </div>
                <div className="botContainer w-full h-full px-10 lg:px-50">
                    {/* Pass the handleRemove callback to Table and refresh trigger */}
                    <Table onRemove={handleRemove} onUpdate={handleUpdate} refreshTrigger={refreshTable} />
                    {error && <p className="text-red-500 mb-4">{error}</p>}
                    <div className="addCont w-full flex justify-end">
                        {/* Changed onClick to call handleOpen with 'add' mode */}
                        <button className="btn btn-soft" onClick={() => handleOpen('add')} disabled={loading}>
                            {loading ? 'Loading...' : 'Add Item'}
                        </button>
                    </div>
                </div>
            </div>
            {/* Pass mode, selectedItem, and onSubmit to ModalForm */}
            <ModalForm 
                isOpen={isOpen}
                onSubmit={handleSubmit}
                onClose={() => { setIsOpen(false) }}
                mode={modalMode}  // Added mode prop
                item={selectedItem}  // Added: Pass the selected item for context
            />
        </>
    );
}

export default LostAndFound;