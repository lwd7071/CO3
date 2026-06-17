USE my_blog_db;


INSERT INTO posts (title, slug, content, excerpt, thumbnail_url) VALUES 
('Bai viet dau tien', 'bai-viet-1', 'Noi dung bai viet so 1 rat thu vi.', 'Tom tat 1', 'img1.jpg'),
('Bai viet so hai', 'bai-viet-2', 'Noi dung bai viet so 2 dang cap.', 'Tom tat 2', 'img2.jpg');



INSERT INTO projects (name, description, tech_stack, github_link) VALUES 
('Cyber Theme Net Cafe', 'He thong quan ly quan net', 'NodeJS, MySQL', 'https://github.com/vinhdong/net-cafe'),
('Chemistry Data Engine', 'Engine xu ly phan ung hoa hoc', 'NodeJS, Express', 'https://github.com/vinhdong/chem-engine');



INSERT INTO newsletter (email) VALUES 
('test@example.com'),
('student@hcmute.edu.vn');