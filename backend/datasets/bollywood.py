"""Bollywood box office seed data — ~20 rows per table."""

BOLLYWOOD_SCHEMA = {
    "movies": ["movie_id", "title", "release_year", "genre", "director", "language", "budget_crores"],
    "actors": ["actor_id", "actor_name", "gender", "debut_year"],
    "box_office": ["record_id", "movie_id", "opening_day_crores", "week1_crores", "total_crores", "verdict"],
}

SEED_SQL = """
CREATE TABLE movies (
    movie_id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    release_year INTEGER,
    genre TEXT,
    director TEXT,
    language TEXT DEFAULT 'Hindi',
    budget_crores REAL
);

CREATE TABLE actors (
    actor_id INTEGER PRIMARY KEY,
    actor_name TEXT NOT NULL,
    gender TEXT,
    debut_year INTEGER
);

CREATE TABLE movie_cast (
    cast_id INTEGER PRIMARY KEY,
    movie_id INTEGER,
    actor_id INTEGER,
    role_type TEXT,
    FOREIGN KEY (movie_id) REFERENCES movies(movie_id),
    FOREIGN KEY (actor_id) REFERENCES actors(actor_id)
);

CREATE TABLE box_office (
    record_id INTEGER PRIMARY KEY,
    movie_id INTEGER UNIQUE,
    opening_day_crores REAL,
    week1_crores REAL,
    total_crores REAL,
    verdict TEXT,
    FOREIGN KEY (movie_id) REFERENCES movies(movie_id)
);

INSERT INTO movies VALUES
(1, 'Pathaan', 2023, 'Action', 'Siddharth Anand', 'Hindi', 250.0),
(2, 'KGF Chapter 2', 2022, 'Action', 'Prashanth Neel', 'Kannada', 100.0),
(3, 'RRR', 2022, 'Period Action', 'S.S. Rajamouli', 'Telugu', 550.0),
(4, 'Brahmastra', 2022, 'Fantasy', 'Ayan Mukerji', 'Hindi', 410.0),
(5, 'Drishyam 2', 2022, 'Thriller', 'Abhishek Pathak', 'Hindi', 60.0),
(6, 'Jawan', 2023, 'Action Thriller', 'Atlee', 'Hindi', 300.0),
(7, 'Animal', 2023, 'Action Drama', 'Sandeep Reddy Vanga', 'Hindi', 100.0),
(8, 'Dunki', 2023, 'Drama', 'Rajkumar Hirani', 'Hindi', 150.0),
(9, 'Tiger 3', 2023, 'Action Spy', 'Maneesh Sharma', 'Hindi', 300.0),
(10, 'Gadar 2', 2023, 'Action Drama', 'Anil Sharma', 'Hindi', 70.0),
(11, '12th Fail', 2023, 'Biopic Drama', 'Vidhu Vinod Chopra', 'Hindi', 25.0),
(12, 'Rocky Aur Rani Kii Prem Kahaani', 2023, 'Romance', 'Karan Johar', 'Hindi', 150.0),
(13, 'Adipurush', 2023, 'Mythological', 'Om Raut', 'Hindi', 700.0),
(14, 'Bholaa', 2023, 'Action', 'Ajay Devgn', 'Hindi', 80.0),
(15, 'Tu Jhoothi Main Makkaar', 2023, 'Romantic Comedy', 'Luv Ranjan', 'Hindi', 90.0),
(16, 'Kisi Ka Bhai Kisi Ki Jaan', 2023, 'Action Comedy', 'Farhad Samji', 'Hindi', 150.0),
(17, 'Satyaprem Ki Katha', 2023, 'Romance Drama', 'Sameer Vidwans', 'Hindi', 55.0),
(18, 'Mission Raniganj', 2023, 'Biography', 'Tinu Suresh Desai', 'Hindi', 80.0),
(19, 'Bloody Daddy', 2023, 'Action Thriller', 'Ali Abbas Zafar', 'Hindi', 90.0),
(20, 'Kuttey', 2023, 'Crime Thriller', 'Aasman Bhardwaj', 'Hindi', 35.0);

INSERT INTO actors VALUES
(1, 'Shah Rukh Khan', 'Male', 1992),
(2, 'Deepika Padukone', 'Female', 2007),
(3, 'Yash', 'Male', 2008),
(4, 'Jr. NTR', 'Male', 2001),
(5, 'Ram Charan', 'Male', 2007),
(6, 'Ranbir Kapoor', 'Male', 2007),
(7, 'Alia Bhatt', 'Female', 2012),
(8, 'Ajay Devgn', 'Male', 1991),
(9, 'Tabu', 'Female', 1991),
(10, 'Salman Khan', 'Male', 1988),
(11, 'Katrina Kaif', 'Female', 2003),
(12, 'Bobby Deol', 'Male', 1995),
(13, 'Sunny Deol', 'Male', 1983),
(14, 'Ranveer Singh', 'Male', 2010),
(15, 'Alia Bhatt', 'Female', 2012),
(16, 'Hrithik Roshan', 'Male', 2000),
(17, 'Prabhas', 'Male', 2002),
(18, 'Kartik Aaryan', 'Male', 2011),
(19, 'Kiara Advani', 'Female', 2014),
(20, 'Vikrant Massey', 'Male', 2014);

INSERT INTO movie_cast VALUES
(1, 1, 1, 'Lead'),
(2, 1, 2, 'Lead'),
(3, 2, 3, 'Lead'),
(4, 3, 4, 'Lead'),
(5, 3, 5, 'Lead'),
(6, 4, 6, 'Lead'),
(7, 4, 7, 'Lead'),
(8, 5, 8, 'Lead'),
(9, 5, 9, 'Supporting'),
(10, 6, 1, 'Lead'),
(11, 7, 12, 'Lead'),
(12, 8, 1, 'Lead'),
(13, 9, 10, 'Lead'),
(14, 9, 11, 'Lead'),
(15, 10, 13, 'Lead'),
(16, 11, 20, 'Lead'),
(17, 12, 14, 'Lead'),
(18, 12, 7, 'Lead'),
(19, 15, 18, 'Lead'),
(20, 17, 18, 'Lead');

INSERT INTO box_office VALUES
(1, 1, 55.0, 270.0, 1050.0, 'Blockbuster'),
(2, 2, 53.95, 212.0, 1200.0, 'All-Time Blockbuster'),
(3, 3, 31.0, 272.0, 900.0, 'Blockbuster'),
(4, 4, 36.0, 200.0, 431.0, 'Hit'),
(5, 5, 9.0, 65.0, 270.0, 'Super Hit'),
(6, 6, 75.0, 374.0, 1140.0, 'All-Time Blockbuster'),
(7, 7, 63.0, 345.0, 900.0, 'Blockbuster'),
(8, 8, 40.0, 186.0, 470.0, 'Average'),
(9, 9, 44.0, 245.0, 466.0, 'Average'),
(10, 10, 40.0, 195.0, 525.0, 'Blockbuster'),
(11, 11, 1.5, 14.0, 70.0, 'Super Hit'),
(12, 12, 22.0, 115.0, 310.0, 'Hit'),
(13, 13, 44.0, 218.0, 390.0, 'Flop'),
(14, 14, 11.0, 48.0, 88.0, 'Flop'),
(15, 15, 32.0, 145.0, 290.0, 'Hit'),
(16, 16, 31.0, 125.0, 205.0, 'Flop'),
(17, 17, 9.0, 49.0, 150.0, 'Hit'),
(18, 18, 5.0, 35.0, 80.0, 'Average'),
(19, 19, 3.5, 19.0, 32.0, 'Disaster'),
(20, 20, 3.0, 12.0, 24.0, 'Disaster');
"""
