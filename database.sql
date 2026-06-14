-- Database: smartparking_report_remed
CREATE DATABASE IF NOT EXISTS smartparking_report_remed;
USE smartparking_report_remed;

-- Table: users
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Table: laporan
CREATE TABLE IF NOT EXISTS laporan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    lokasi VARCHAR(255) NOT NULL,
    waktu_laporan DATETIME NOT NULL,
    jumlah_kendaraan INT NOT NULL,
    status_pelanggaran ENUM('Ringan', 'Sedang', 'Berat') NOT NULL,
    deskripsi TEXT,
    foto_bukti VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Business Rules (Note for Backend):
-- Status Pelanggaran determined by jumlah_kendaraan:
-- 1-5  => Ringan
-- 6-15 => Sedang
-- >15  => Berat
