-- Reset whole database (as root user)
DROP DATABASE IF EXISTS mediashare;
CREATE DATABASE mediashare;
USE mediashare;

-- Create database sructure
CREATE TABLE Users (
  user_id INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  user_level_id INT,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE MediaItems (
  media_id INT NOT NULL AUTO_INCREMENT,
  user_id INT NOT NULL,
  filename VARCHAR(255) NOT NULL,
  filesize INT NOT NULL,
  media_type VARCHAR(255) NOT NULL,
  title VARCHAR(255) NOT NULL,
  description VARCHAR(255),
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (media_id),
  FOREIGN KEY (user_id) REFERENCES Users(user_id)
);

-- tiedostopolku (copy path) / \Users\medin\OneDrive\Työpöytä\UAD>

--Add some mock/test data

-- Script käyttö, mysql komentorivillä: source <tiedostopolku>
-- tiedotopolun saa (copy path) -toiminnolla tai raaha script tiedostoselaimesta komentoriville

-- Olemassaolevan kannan export (käyttöjärjestelmän, ei mysql client) komentorivillä:
-- mysqldump -u root -pMunsalakala mediashare > 