CREATE DATABASE IF NOT EXISTS job_tracker
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE job_tracker;

CREATE TABLE IF NOT EXISTS job_application (
  id VARCHAR(36) NOT NULL,
  company VARCHAR(120) NOT NULL,
  role VARCHAR(120) NOT NULL,
  status ENUM('applied', 'interview', 'offer', 'rejected') NOT NULL,
  createdAt VARCHAR(40) NOT NULL,
  PRIMARY KEY (id)
);

DELETE FROM job_application;

ALTER TABLE job_application
  MODIFY COLUMN id INT NOT NULL AUTO_INCREMENT;

ALTER TABLE job_application
  MODIFY COLUMN createdAt DATE NOT NULL DEFAULT (CURRENT_DATE);
  
INSERT INTO job_application (id, company, role, status, createdAt) VALUES
  ('1', 'Google', 'SWE', 'applied', '2026-12-01'),
  ('2', 'Google', 'Frontend engineer', 'interview', '2026-12-05'),
  ('3', 'Amazon', 'Dev Ops', 'rejected', '2026-12-18');

