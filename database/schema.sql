-- Varshini Farm House Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- INQUIRIES TABLE
-- Stores all contact/booking inquiries from visitors
-- =====================================================
CREATE TABLE IF NOT EXISTS inquiries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    service_type VARCHAR(50) NOT NULL CHECK (service_type IN ('stay', 'event', 'tour', 'produce', 'general')),
    preferred_dates TEXT,
    guests INTEGER,
    message TEXT NOT NULL,
    status VARCHAR(20) DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'confirmed', 'closed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for faster status filtering
CREATE INDEX idx_inquiries_status ON inquiries(status);
CREATE INDEX idx_inquiries_created_at ON inquiries(created_at DESC);

-- =====================================================
-- SERVICES TABLE
-- Stores service offerings that can be edited by admin
-- =====================================================
CREATE TABLE IF NOT EXISTS services (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(100) NOT NULL,
    slug VARCHAR(100) UNIQUE NOT NULL,
    description TEXT NOT NULL,
    features TEXT[] DEFAULT ARRAY[]::TEXT[],
    image_url TEXT,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for slug lookups
CREATE INDEX idx_services_slug ON services(slug);
CREATE INDEX idx_services_active ON services(is_active) WHERE is_active = TRUE;

-- =====================================================
-- GALLERY IMAGES TABLE
-- Stores gallery images metadata
-- =====================================================
CREATE TABLE IF NOT EXISTS gallery_images (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    image_url TEXT NOT NULL,
    alt_text VARCHAR(200),
    category VARCHAR(50) DEFAULT 'property' CHECK (category IN ('property', 'experience')),
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for category filtering
CREATE INDEX idx_gallery_category ON gallery_images(category);

-- =====================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- =====================================================

-- Enable RLS on all tables
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- Inquiries policies
-- Anyone can INSERT (submit inquiry)
CREATE POLICY "Anyone can submit inquiry" ON inquiries
    FOR INSERT WITH CHECK (true);

-- Only authenticated users can SELECT, UPDATE, DELETE
CREATE POLICY "Authenticated users can view inquiries" ON inquiries
    FOR SELECT USING (auth.role() = 'authenticated' OR auth.role() = 'service_role');

CREATE POLICY "Authenticated users can update inquiries" ON inquiries
    FOR UPDATE USING (auth.role() = 'authenticated' OR auth.role() = 'service_role');

CREATE POLICY "Authenticated users can delete inquiries" ON inquiries
    FOR DELETE USING (auth.role() = 'authenticated' OR auth.role() = 'service_role');

-- Services policies
-- Anyone can SELECT active services
CREATE POLICY "Anyone can view active services" ON services
    FOR SELECT USING (is_active = TRUE OR auth.role() = 'authenticated' OR auth.role() = 'service_role');

-- Only authenticated users can INSERT, UPDATE, DELETE
CREATE POLICY "Authenticated users can manage services" ON services
    FOR ALL USING (auth.role() = 'authenticated' OR auth.role() = 'service_role');

-- Gallery policies
-- Anyone can SELECT
CREATE POLICY "Anyone can view gallery" ON gallery_images
    FOR SELECT USING (true);

-- Only authenticated users can INSERT, UPDATE, DELETE
CREATE POLICY "Authenticated users can manage gallery" ON gallery_images
    FOR ALL USING (auth.role() = 'authenticated' OR auth.role() = 'service_role');

-- =====================================================
-- TRIGGER FOR UPDATED_AT
-- =====================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_inquiries_updated_at
    BEFORE UPDATE ON inquiries
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_services_updated_at
    BEFORE UPDATE ON services
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- SEED DATA (Optional - Run separately if needed)
-- =====================================================

-- Insert default services
INSERT INTO services (title, slug, description, features, image_url, display_order, is_active)
VALUES
    (
        'Farm Stays',
        'farm-stays',
        'Experience the tranquility of rural life with our luxurious farm stay accommodations. Wake up to birdsong, enjoy farm-fresh breakfasts, and unwind in nature.',
        ARRAY['Comfortable cottages with modern amenities', 'Farm-fresh breakfast included', 'Evening bonfire sessions', 'Nature walks and bird watching', 'Complimentary WiFi'],
        'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800',
        1,
        TRUE
    ),
    (
        'Events & Celebrations',
        'events',
        'Host your special occasions in our picturesque farm setting. From intimate weddings to corporate retreats, we provide the perfect backdrop for memorable events.',
        ARRAY['Scenic outdoor venues', 'Customizable event packages', 'Professional catering services', 'Accommodation for guests', 'Event planning assistance'],
        'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800',
        2,
        TRUE
    ),
    (
        'Farm Tours & Activities',
        'farm-tours',
        'Discover the joy of farm life with our guided tours and hands-on activities. Perfect for families, schools, and anyone curious about sustainable agriculture.',
        ARRAY['Guided farm walks', 'Animal feeding experiences', 'Organic farming demonstrations', 'Seasonal harvesting activities', 'Farm-to-table cooking classes'],
        'https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800',
        3,
        TRUE
    ),
    (
        'Organic Produce',
        'organic-produce',
        'Take home the freshest organic vegetables, fruits, and farm products. All grown using sustainable practices without harmful chemicals.',
        ARRAY['Seasonal vegetables and fruits', 'Fresh dairy products', 'Organic honey and jams', 'Farm-fresh eggs', 'Pickup and delivery options'],
        'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800',
        4,
        TRUE
    )
ON CONFLICT (slug) DO NOTHING;

-- Insert sample gallery images
INSERT INTO gallery_images (image_url, alt_text, category, display_order)
VALUES
    ('https://images.unsplash.com/photo-1500076656116-558758c991c1?w=800', 'Farm landscape', 'property', 1),
    ('https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=800', 'Farm cottage', 'property', 2),
    ('https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800', 'Cozy bedroom', 'property', 3),
    ('https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800', 'Outdoor event', 'experience', 4),
    ('https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800', 'Fresh produce', 'experience', 5),
    ('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800', 'Sunrise view', 'property', 6)
ON CONFLICT DO NOTHING;
