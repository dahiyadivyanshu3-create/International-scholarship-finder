CREATE DATABASE IF NOT EXISTS scholarship_finder
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE scholarship_finder;

CREATE TABLE users (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(100) NOT NULL,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE profiles (
  user_id           INT PRIMARY KEY,
  nationality       VARCHAR(80),
  education_level   ENUM('Undergraduate','Masters','PhD'),
  degree            VARCHAR(80),
  field_of_study    VARCHAR(100),
  cgpa              DECIMAL(4,2),
  graduation_year   SMALLINT,
  target_level      ENUM('Undergraduate','Masters','PhD'),
  preferred_country VARCHAR(80),
  updated_at        TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE scholarships (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(200) NOT NULL,
  provider      VARCHAR(200),
  country       VARCHAR(80)  NOT NULL,
  country_code  CHAR(2)      NOT NULL,
  funding_type  ENUM('Fully Funded','Partial Funded') NOT NULL,
  deadline      DATE         NOT NULL,
  official_url  VARCHAR(500),
  about         TEXT,
  min_cgpa      DECIMAL(4,2),
  INDEX idx_country  (country),
  INDEX idx_deadline (deadline),
  INDEX idx_funding  (funding_type)
) ENGINE=InnoDB;

CREATE TABLE scholarship_levels (
  scholarship_id INT NOT NULL,
  level          ENUM('Undergraduate','Masters','PhD') NOT NULL,
  PRIMARY KEY (scholarship_id, level),
  FOREIGN KEY (scholarship_id) REFERENCES scholarships(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE scholarship_items (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  scholarship_id INT NOT NULL,
  section        ENUM('eligibility','benefit','how_to_apply') NOT NULL,
  position       TINYINT NOT NULL DEFAULT 0,
  text           VARCHAR(500) NOT NULL,
  INDEX idx_items (scholarship_id, section, position),
  FOREIGN KEY (scholarship_id) REFERENCES scholarships(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE scholarship_faqs (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  scholarship_id INT NOT NULL,
  question       VARCHAR(300) NOT NULL,
  answer         TEXT NOT NULL,
  FOREIGN KEY (scholarship_id) REFERENCES scholarships(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE saved_scholarships (
  user_id        INT NOT NULL,
  scholarship_id INT NOT NULL,
  saved_at       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, scholarship_id),
  FOREIGN KEY (user_id)        REFERENCES users(id)        ON DELETE CASCADE,
  FOREIGN KEY (scholarship_id) REFERENCES scholarships(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE applications (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  user_id        INT NOT NULL,
  scholarship_id INT NOT NULL,
  applied_on     DATE NOT NULL,
  status         ENUM('In Progress','Shortlisted','Rejected') NOT NULL DEFAULT 'In Progress',
  UNIQUE KEY uq_user_scholarship (user_id, scholarship_id),
  FOREIGN KEY (user_id)        REFERENCES users(id)        ON DELETE CASCADE,
  FOREIGN KEY (scholarship_id) REFERENCES scholarships(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE notifications (
  id         INT AUTO_INCREMENT PRIMARY KEY,
  user_id    INT NOT NULL,
  type       ENUM('Deadlines','Updates','System') NOT NULL,
  title      VARCHAR(150) NOT NULL,
  message    VARCHAR(500) NOT NULL,
  is_read    BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_user_unread (user_id, is_read),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;