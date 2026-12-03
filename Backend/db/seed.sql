USE scholarship_finder;

DELETE FROM scholarships WHERE id > 0;
ALTER TABLE scholarships AUTO_INCREMENT = 1;

INSERT INTO scholarships (id, name, country, country_code, funding_type, deadline, about) VALUES
(1, 'Fulbright Foreign Student Program', 'USA', 'US', 'Fully Funded', '2026-12-20',
 'Funding for international students to pursue graduate study, research or teaching in the United States.'),
(2, 'Chevening Scholarships', 'UK', 'GB', 'Fully Funded', '2027-03-10',
 'A UK government scholarship for international students to study a one-year master''s degree in the UK.'),
(3, 'DAAD Scholarships', 'Germany', 'DE', 'Fully Funded', '2027-01-15',
 'Scholarships from the German Academic Exchange Service for study and research in Germany.'),
(4, 'Australia Awards Scholarships', 'Australia', 'AU', 'Fully Funded', '2026-11-05',
 'A scholarship for students from developing countries to study in Australia.'),
(5, 'Erasmus Mundus Joint Masters', 'Europe', 'EU', 'Partial Funded', '2027-02-28',
 'Joint master''s programmes offered by universities across Europe.');

INSERT INTO scholarship_levels (scholarship_id, level) VALUES
(1,'Masters'),(1,'PhD'),(2,'Masters'),(3,'Masters'),(3,'PhD'),(4,'Masters'),(5,'Masters');

INSERT INTO scholarship_items (scholarship_id, section, position, text) VALUES
(1,'eligibility',1,'Bachelor''s degree with a strong academic record'),
(1,'eligibility',2,'Good English language proficiency'),
(1,'eligibility',3,'Apply through the programme office in your home country'),
(1,'benefit',1,'Tuition coverage'),(1,'benefit',2,'Monthly living allowance'),
(1,'benefit',3,'Health insurance'),(1,'benefit',4,'Travel grant'),
(1,'how_to_apply',1,'Check eligibility on the official website'),
(1,'how_to_apply',2,'Prepare your documents and statement of purpose'),
(1,'how_to_apply',3,'Submit the online application before the deadline'),

(2,'eligibility',1,'Undergraduate degree'),
(2,'eligibility',2,'Work experience as required by the programme'),
(2,'eligibility',3,'Intention to return to your home country after the course'),
(2,'benefit',1,'Tuition fees'),(2,'benefit',2,'Monthly stipend'),(2,'benefit',3,'Travel costs'),
(2,'how_to_apply',1,'Choose your courses'),
(2,'how_to_apply',2,'Complete the online application'),
(2,'how_to_apply',3,'Submit references and documents'),

(3,'eligibility',1,'Bachelor''s degree'),
(3,'eligibility',2,'Good academic record'),
(3,'eligibility',3,'Motivation letter and recommendation letters'),
(3,'benefit',1,'Monthly payment'),(3,'benefit',2,'Health insurance'),(3,'benefit',3,'Travel allowance'),
(3,'how_to_apply',1,'Find your programme in the DAAD database'),
(3,'how_to_apply',2,'Prepare the required documents'),
(3,'how_to_apply',3,'Apply online'),

(4,'eligibility',1,'Citizen of an eligible country'),
(4,'eligibility',2,'Meets the academic requirements'),
(4,'eligibility',3,'Plans to contribute to your home country'),
(4,'benefit',1,'Tuition fees'),(4,'benefit',2,'Travel'),
(4,'benefit',3,'Living allowance'),(4,'benefit',4,'Health cover'),
(4,'how_to_apply',1,'Check if your country is eligible'),
(4,'how_to_apply',2,'Complete the online application'),
(4,'how_to_apply',3,'Submit documents before the deadline'),

(5,'eligibility',1,'Bachelor''s degree'),
(5,'eligibility',2,'English proficiency'),
(5,'eligibility',3,'Meets the programme''s own requirements'),
(5,'benefit',1,'Funding varies by programme'),
(5,'benefit',2,'Study at more than one European university'),
(5,'how_to_apply',1,'Select a master''s programme'),
(5,'how_to_apply',2,'Apply directly to that programme'),
(5,'how_to_apply',3,'Check its scholarship rules');

INSERT INTO scholarship_faqs (scholarship_id, question, answer) VALUES
(1,'Is this scholarship fully funded?','Funding depends on the programme. Check the official website.'),
(2,'Can I apply for any course?','Only for courses listed by the scholarship. Check the official site.'),
(3,'Do I need to know German?','It depends on the programme. Many courses are in English.'),
(4,'Who can apply?','Students from eligible developing countries. Check the official list.'),
(5,'Do I apply once for all programmes?','No. Each programme has its own application.');