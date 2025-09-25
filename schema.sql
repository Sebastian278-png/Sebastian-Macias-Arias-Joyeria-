CREATE DATABASE joyeria;
USE joyeria;

CREATE TABLE joyas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  codigo VARCHAR(50) UNIQUE,
  nombre VARCHAR(100),
  material VARCHAR(50),
  stock INT,
  precio DECIMAL(10,2),
  descripcion TEXT
);