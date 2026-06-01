-- Smart Bus Ticket System Database
CREATE DATABASE IF NOT EXISTS smartbus;
USE smartbus;

DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS tickets;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS schedules;
DROP TABLE IF EXISTS buses;
DROP TABLE IF EXISTS drivers;
DROP TABLE IF EXISTS routes;
DROP TABLE IF EXISTS passengers;
DROP TABLE IF EXISTS admins;

CREATE TABLE admins (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE passengers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fullName VARCHAR(150) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL,
  phone VARCHAR(20),
  password VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE routes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  origin VARCHAR(100) NOT NULL,
  destination VARCHAR(100) NOT NULL,
  distanceKm DECIMAL(8,2) DEFAULT 0,
  price DECIMAL(10,2) NOT NULL
);

CREATE TABLE drivers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fullName VARCHAR(150) NOT NULL,
  licenseNumber VARCHAR(50) UNIQUE NOT NULL,
  phone VARCHAR(20)
);

CREATE TABLE buses (
  id INT AUTO_INCREMENT PRIMARY KEY,
  plateNumber VARCHAR(20) UNIQUE NOT NULL,
  capacity INT NOT NULL,
  model VARCHAR(100),
  driverId INT,
  FOREIGN KEY (driverId) REFERENCES drivers(id) ON DELETE SET NULL
);

CREATE TABLE schedules (
  id INT AUTO_INCREMENT PRIMARY KEY,
  busId INT NOT NULL,
  routeId INT NOT NULL,
  departureTime DATETIME NOT NULL,
  arrivalTime DATETIME NOT NULL,
  availableSeats INT NOT NULL,
  FOREIGN KEY (busId) REFERENCES buses(id) ON DELETE CASCADE,
  FOREIGN KEY (routeId) REFERENCES routes(id) ON DELETE CASCADE
);

CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  passengerId INT NOT NULL,
  scheduleId INT NOT NULL,
  seatNumber INT NOT NULL,
  bookingDate TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status ENUM('pending','confirmed','cancelled') DEFAULT 'pending',
  FOREIGN KEY (passengerId) REFERENCES passengers(id) ON DELETE CASCADE,
  FOREIGN KEY (scheduleId) REFERENCES schedules(id) ON DELETE CASCADE
);

CREATE TABLE tickets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bookingId INT NOT NULL,
  ticketCode VARCHAR(50) UNIQUE NOT NULL,
  issuedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (bookingId) REFERENCES bookings(id) ON DELETE CASCADE
);

CREATE TABLE payments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bookingId INT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  method ENUM('mtn_momo','airtel_money','card','cash') DEFAULT 'mtn_momo',
  paymentStatus ENUM('pending','paid','failed') DEFAULT 'paid',
  paidAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (bookingId) REFERENCES bookings(id) ON DELETE CASCADE
);

-- Default admin: admin / admin123  (bcrypt hash)
INSERT INTO admins (username, password) VALUES
('admin', '$2b$10$3ietG7JHZ56wZphtll6xC.ZzNJCPX6fhyPEOlH8oGmwckf70yBJly');

-- Sample data
INSERT INTO routes (origin, destination, distanceKm, price) VALUES
('Kigali','Musanze',105,2500),
('Kigali','Huye',135,3000),
('Kigali','Rubavu',155,3500),
('Kigali','Nyagatare',160,3500);

INSERT INTO drivers (fullName, licenseNumber, phone) VALUES
('Jean Bosco','RW-DRV-001','0788111111'),
('Eric Mugisha','RW-DRV-002','0788222222');

INSERT INTO buses (plateNumber, capacity, model, driverId) VALUES
('RAD123A',50,'Yutong ZK6122',1),
('RAB456B',40,'Higer KLQ6109',2);

INSERT INTO schedules (busId, routeId, departureTime, arrivalTime, availableSeats) VALUES
(1,1,'2026-06-02 08:00:00','2026-06-02 10:30:00',50),
(2,2,'2026-06-02 09:00:00','2026-06-02 12:00:00',40),
(1,3,'2026-06-03 07:00:00','2026-06-03 10:30:00',50);

-- Sample passenger: passenger@test.com / pass123
INSERT INTO passengers (fullName,email,phone,password) VALUES
('Test Passenger','passenger@test.com','0788000000','$2b$10$m4VXnK9VrFOWQ603xrxYJOA1lvdXDpbDkz8gUgbc1a1snxaS9iB4m');
