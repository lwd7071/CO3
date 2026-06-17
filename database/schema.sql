
CREATE DATABASE IF NOT EXISTS my_blog_db;
USE my_blog_db;


CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL, 
    content TEXT NOT NULL,
    excerpt VARCHAR(500),
    thumbnail_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    tech_stack VARCHAR(255),
    github_link VARCHAR(255),
    thumbnail VARCHAR(255)
);


CREATE TABLE IF NOT EXISTS newsletter (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    subscribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


CREATE TABLE IF NOT EXISTS about (
    id INT PRIMARY KEY,
    bio TEXT,
    avatar_url VARCHAR(255),
    social_links JSON 
);


INSERT INTO about (id, bio, avatar_url, social_links)
VALUES (
    1, 
    'Messi in my heart ', 
    'https://tse3.mm.bing.net/th/id/OIP.0VpGQMXdi8VOHbCHH3AaQwHaEK?cb=thfc1falcon2&rs=1&pid=ImgDetMain&o=7&rm=3', 
    '{"github": "https://github.com", "linkedin": "https://linkedin.com"}'
) ON DUPLICATE KEY UPDATE id=1;
