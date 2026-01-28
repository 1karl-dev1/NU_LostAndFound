-- Create database
CREATE DATABASE nu_lostandfound;

-- Connect to the database
\c nu_lostandfound

-- Create items table
CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    date DATE NOT NULL,
    status VARCHAR(50) NOT NULL CHECK (status IN ('Lost', 'Found')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO items (name, description, date, status) VALUES
('School Bag', 'White bag with small handle', '2025-07-09', 'Lost'),
('Pencil Case', 'Black pencil case with keychain', '2025-07-09', 'Lost'),
('Iphone 11', 'Purple case', '2025-07-09', 'Lost'),
('Watch', 'White apple watch found in room 425', '2025-07-09', 'Found'),
('Apple Watch', 'White apple watch found in room 425', '2025-07-09', 'Found'),
('Keys', 'Silver keys with blue keychain', '2025-07-10', 'Lost'),
('Notebook', 'Blue notebook with notes', '2025-07-10', 'Found'),
('Headphones', 'Black wireless headphones', '2025-07-11', 'Lost'),
('Glasses', 'Black-framed glasses in case', '2025-07-11', 'Found'),
('USB Drive', '16GB Kingston USB drive', '2025-07-12', 'Lost');
