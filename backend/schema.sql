-- ==============================
-- DROP TABLES (SAFE RESET)
-- ==============================
DROP TABLE IF EXISTS villages;
DROP TABLE IF EXISTS sub_districts;
DROP TABLE IF EXISTS districts;
DROP TABLE IF EXISTS states;


-- ==============================
-- STATES TABLE
-- ==============================
CREATE TABLE states (
    state_id INT PRIMARY KEY,
    state_name VARCHAR(100) NOT NULL
);


-- ==============================
-- DISTRICTS TABLE
-- ==============================
CREATE TABLE districts (
    district_id INT PRIMARY KEY,
    district_name VARCHAR(100) NOT NULL,
    state_id INT NOT NULL,
    
    CONSTRAINT fk_state
        FOREIGN KEY (state_id)
        REFERENCES states(state_id)
        ON DELETE CASCADE
);


-- ==============================
-- SUB-DISTRICTS TABLE
-- ==============================
CREATE TABLE sub_districts (
    subdistrict_id INT PRIMARY KEY,
    subdistrict_name VARCHAR(100) NOT NULL,
    district_id INT NOT NULL,
    
    CONSTRAINT fk_district
        FOREIGN KEY (district_id)
        REFERENCES districts(district_id)
        ON DELETE CASCADE
);


-- ==============================
-- VILLAGES TABLE
-- ==============================
CREATE TABLE villages (
    village_id INT PRIMARY KEY,
    village_name VARCHAR(150) NOT NULL,
    subdistrict_id INT NOT NULL,
    
    CONSTRAINT fk_subdistrict
        FOREIGN KEY (subdistrict_id)
        REFERENCES sub_districts(subdistrict_id)
        ON DELETE CASCADE
);


-- ==============================
-- INDEXES (FOR PERFORMANCE)
-- ==============================

-- Foreign key indexes
CREATE INDEX idx_districts_state_id ON districts(state_id);
CREATE INDEX idx_subdistricts_district_id ON sub_districts(district_id);
CREATE INDEX idx_villages_subdistrict_id ON villages(subdistrict_id);

-- Search optimization indexes
CREATE INDEX idx_states_name ON states(state_name);
CREATE INDEX idx_districts_name ON districts(district_name);
CREATE INDEX idx_subdistricts_name ON sub_districts(subdistrict_name);
CREATE INDEX idx_villages_name ON villages(village_name);


-- ==============================
-- OPTIONAL: CASE-INSENSITIVE SEARCH (PostgreSQL)
-- ==============================
-- Useful for autocomplete

CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE INDEX idx_villages_name_trgm
ON villages USING gin (village_name gin_trgm_ops);