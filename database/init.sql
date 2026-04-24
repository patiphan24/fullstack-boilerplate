-- Create the items table
CREATE TABLE IF NOT EXISTS items (
  id   SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL
);

-- Seed a couple of starter rows
INSERT INTO items (name) VALUES ('Buy groceries'), ('Read a book');
