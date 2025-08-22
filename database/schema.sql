-- MySQL schema for Naukri-like job portal (job seeker side)
CREATE DATABASE IF NOT EXISTS naukri_clone CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE naukri_clone;

-- Users
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(191) NOT NULL UNIQUE,
  password VARCHAR(191) NOT NULL,
  role ENUM('seeker','recruiter','admin') DEFAULT 'seeker',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Profiles
CREATE TABLE IF NOT EXISTS profiles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  headline VARCHAR(255),
  location VARCHAR(120),
  resume_url VARCHAR(255),
  about_me TEXT,
  profile_strength INT DEFAULT 0,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Experience
CREATE TABLE IF NOT EXISTS experience (
  id INT AUTO_INCREMENT PRIMARY KEY,
  profile_id INT NOT NULL,
  company VARCHAR(150),
  role VARCHAR(150),
  years DECIMAL(4,1),
  description TEXT,
  FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
);

-- Education
CREATE TABLE IF NOT EXISTS education (
  id INT AUTO_INCREMENT PRIMARY KEY,
  profile_id INT NOT NULL,
  degree VARCHAR(150),
  institution VARCHAR(200),
  year INT,
  FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
);

-- Skills
CREATE TABLE IF NOT EXISTS skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  profile_id INT NOT NULL,
  skill_name VARCHAR(120),
  level ENUM('Beginner','Intermediate','Advanced','Expert') DEFAULT 'Intermediate',
  FOREIGN KEY (profile_id) REFERENCES profiles(id) ON DELETE CASCADE
);

-- Jobs
CREATE TABLE IF NOT EXISTS jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  company VARCHAR(200) NOT NULL,
  location VARCHAR(120),
  salary_min INT NULL,
  salary_max INT NULL,
  job_type ENUM('Full-time','Part-time','Contract','Internship','Remote','Hybrid') DEFAULT 'Full-time',
  description TEXT,
  skills_required VARCHAR(255),
  posted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Applications
CREATE TABLE IF NOT EXISTS applications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  job_id INT NOT NULL,
  status ENUM('Applied','Viewed','Shortlisted','Rejected','Hired') DEFAULT 'Applied',
  applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
);

-- Saved Jobs
CREATE TABLE IF NOT EXISTS saved_jobs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  job_id INT NOT NULL,
  saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uniq_saved (user_id, job_id),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE
);

-- Job Alerts
CREATE TABLE IF NOT EXISTS job_alerts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  keywords VARCHAR(255),
  location VARCHAR(120),
  frequency ENUM('daily','weekly','monthly') DEFAULT 'daily',
  last_sent TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Seed a few jobs
INSERT INTO jobs (title, company, location, salary_min, salary_max, job_type, description, skills_required) VALUES
('React Developer', 'RSR Technology', 'Bengaluru', 600000, 1200000, 'Full-time', 'Build modern React apps.', 'React, JavaScript, HTML, CSS'),
('Node.js Engineer', 'CodeCraft', 'Hyderabad', 800000, 1500000, 'Hybrid', 'API development with Express.', 'Node.js, Express, MySQL'),
('Full Stack Developer', 'SkyLoop', 'Remote', 900000, 1800000, 'Remote', 'MERN stack apps end-to-end.', 'React, Node.js, Mongo/MySQL');
