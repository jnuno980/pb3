-- PerfectBuilds Database Schema for Supabase
-- Execute these commands in your Supabase SQL editor

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    slug VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    price DECIMAL(10,2) NOT NULL,
    image_url TEXT,
    category VARCHAR(50) NOT NULL,
    brand VARCHAR(100),
    socket VARCHAR(50), -- Para CPU/Motherboard
    tdp_watt INTEGER, -- Para PSU dimensionamento
    description TEXT,
    stock INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create compatibility table (opcional - para validações futuras)
CREATE TABLE IF NOT EXISTS compatibility (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    type_a VARCHAR(50) NOT NULL, -- Ex: 'cpu_socket'
    value_a VARCHAR(100) NOT NULL, -- Ex: 'AM4'
    type_b VARCHAR(50) NOT NULL, -- Ex: 'mobo_socket'
    value_b VARCHAR(100) NOT NULL, -- Ex: 'AM4'
    is_compatible BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create cart table for user sessions
CREATE TABLE IF NOT EXISTS cart_items (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    session_id VARCHAR(100) NOT NULL,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(session_id, product_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
CREATE INDEX IF NOT EXISTS idx_products_price ON products(price);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_cart_session ON cart_items(session_id);

-- Enable Row Level Security (RLS)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE compatibility ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (allow public read access for products and categories)
CREATE POLICY "Allow public read access to products" ON products
    FOR SELECT USING (true);

CREATE POLICY "Allow public read access to categories" ON categories
    FOR SELECT USING (true);

CREATE POLICY "Allow public read access to compatibility" ON compatibility
    FOR SELECT USING (true);

-- Allow cart operations for anonymous users (using session_id)
CREATE POLICY "Allow cart operations for session" ON cart_items
    FOR ALL USING (true);

-- Insert initial categories
INSERT INTO categories (slug, name, description) VALUES
('cpu', 'CPU', 'Processadores'),
('motherboard', 'Motherboard', 'Placas-mãe'),
('gpu', 'GPU', 'Placas de vídeo'),
('ram', 'RAM', 'Memória RAM'),
('storage', 'Storage', 'Armazenamento (SSD/HDD)'),
('psu', 'PSU', 'Fontes de alimentação'),
('case', 'Case', 'Gabinetes')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample products
INSERT INTO products (name, price, image_url, category, brand, socket, tdp_watt, description, stock) VALUES
-- CPUs
('AMD Ryzen 5 5600X', 899.90, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400', 'cpu', 'AMD', 'AM4', 65, 'Processador AMD Ryzen 5 5600X, 6 núcleos, 12 threads, base 3.7GHz, boost 4.6GHz', 15),
('Intel Core i5-12400F', 799.90, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400', 'cpu', 'Intel', 'LGA1700', 65, 'Processador Intel Core i5-12400F, 6 núcleos, 12 threads, base 2.5GHz, boost 4.4GHz', 12),
('AMD Ryzen 7 5800X3D', 1299.90, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400', 'cpu', 'AMD', 'AM4', 105, 'Processador AMD Ryzen 7 5800X3D, 8 núcleos, 16 threads, com 3D V-Cache', 8),

-- Motherboards
('ASUS ROG Strix B550-F Gaming', 899.90, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', 'motherboard', 'ASUS', 'AM4', 0, 'Placa-mãe ASUS ROG Strix B550-F Gaming, socket AM4, chipset B550', 10),
('MSI MPG Z690 Edge WiFi', 1199.90, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', 'motherboard', 'MSI', 'LGA1700', 0, 'Placa-mãe MSI MPG Z690 Edge WiFi, socket LGA1700, chipset Z690', 7),
('Gigabyte B450M DS3H', 499.90, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', 'motherboard', 'Gigabyte', 'AM4', 0, 'Placa-mãe Gigabyte B450M DS3H, socket AM4, chipset B450', 20),

-- GPUs
('NVIDIA GeForce RTX 4070', 3299.90, 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400', 'gpu', 'NVIDIA', NULL, 200, 'Placa de vídeo NVIDIA GeForce RTX 4070, 12GB GDDR6X, ray tracing', 5),
('AMD Radeon RX 7600 XT', 1999.90, 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400', 'gpu', 'AMD', NULL, 190, 'Placa de vídeo AMD Radeon RX 7600 XT, 16GB GDDR6', 8),
('NVIDIA GeForce RTX 4060', 2299.90, 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=400', 'gpu', 'NVIDIA', NULL, 115, 'Placa de vídeo NVIDIA GeForce RTX 4060, 8GB GDDR6', 12),

-- RAM
('Corsair Vengeance LPX 16GB (2x8GB) DDR4-3200', 399.90, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400', 'ram', 'Corsair', NULL, 0, 'Kit de memória Corsair Vengeance LPX 16GB (2x8GB) DDR4-3200MHz', 25),
('G.Skill Trident Z RGB 32GB (2x16GB) DDR4-3600', 799.90, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400', 'ram', 'G.Skill', NULL, 0, 'Kit de memória G.Skill Trident Z RGB 32GB (2x16GB) DDR4-3600MHz', 15),
('Kingston Fury Beast 8GB DDR4-3200', 199.90, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400', 'ram', 'Kingston', NULL, 0, 'Memória Kingston Fury Beast 8GB DDR4-3200MHz', 30),

-- Storage
('Samsung 980 PRO 1TB NVMe SSD', 599.90, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400', 'storage', 'Samsung', NULL, 0, 'SSD Samsung 980 PRO 1TB NVMe PCIe 4.0, leitura até 7000MB/s', 18),
('WD Blue SN570 500GB NVMe SSD', 299.90, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400', 'storage', 'WD', NULL, 0, 'SSD WD Blue SN570 500GB NVMe PCIe 3.0, leitura até 3500MB/s', 22),
('Seagate BarraCuda 2TB HDD', 249.90, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400', 'storage', 'Seagate', NULL, 0, 'HDD Seagate BarraCuda 2TB 7200RPM SATA 6Gb/s', 35),

-- PSUs
('Corsair RM750x 750W 80+ Gold', 699.90, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400', 'psu', 'Corsair', NULL, 750, 'Fonte Corsair RM750x 750W 80+ Gold Modular, certificação 80+ Gold', 12),
('EVGA SuperNOVA 650 G5 650W 80+ Gold', 599.90, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400', 'psu', 'EVGA', NULL, 650, 'Fonte EVGA SuperNOVA 650 G5 650W 80+ Gold Modular', 15),
('Seasonic Focus GX-550 550W 80+ Gold', 499.90, 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=400', 'psu', 'Seasonic', NULL, 550, 'Fonte Seasonic Focus GX-550 550W 80+ Gold Semi-Modular', 18),

-- Cases
('Fractal Design Meshify C', 499.90, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', 'case', 'Fractal Design', NULL, 0, 'Gabinete Fractal Design Meshify C, mid-tower, vidro temperado', 10),
('Corsair 4000D Airflow', 599.90, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', 'case', 'Corsair', NULL, 0, 'Gabinete Corsair 4000D Airflow, mid-tower, vidro temperado', 8),
('NZXT H510', 399.90, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400', 'case', 'NZXT', NULL, 0, 'Gabinete NZXT H510, mid-tower, vidro temperado', 14)
ON CONFLICT DO NOTHING;

-- Insert compatibility rules
INSERT INTO compatibility (type_a, value_a, type_b, value_b, is_compatible) VALUES
('cpu_socket', 'AM4', 'mobo_socket', 'AM4', true),
('cpu_socket', 'LGA1700', 'mobo_socket', 'LGA1700', true),
('cpu_socket', 'AM5', 'mobo_socket', 'AM5', true),
-- Incompatibilities
('cpu_socket', 'AM4', 'mobo_socket', 'LGA1700', false),
('cpu_socket', 'LGA1700', 'mobo_socket', 'AM4', false)
ON CONFLICT DO NOTHING;

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_categories_updated_at BEFORE UPDATE ON categories
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Note: Permissions are handled by Row Level Security (RLS) policies above
-- The RLS policies already configured allow public read access to products and categories
-- and full access to cart_items for session-based operations
