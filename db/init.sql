CREATE DATABASE IF NOT EXISTS employee_db;
USE employee_db;

CREATE TABLE IF NOT EXISTS employees (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  department VARCHAR(100) NOT NULL,
  salary DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO employees (first_name, last_name, email, department, salary)
VALUES
('Abhishek', 'Kumar', 'abhishek@example.com', 'DevOps', 85000.00),
('Rahul', 'Sharma', 'rahul@example.com', 'Engineering', 72000.00),
('Sneha', 'Rao', 'sneha@example.com', 'QA', 68000.00)
ON DUPLICATE KEY UPDATE department = VALUES(department), salary = VALUES(salary);
