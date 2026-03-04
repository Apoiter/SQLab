"""IPL cricket stats seed data — ~20 rows per table."""

IPL_SCHEMA = {
    "teams": ["team_id", "team_name", "city", "titles"],
    "players": ["player_id", "player_name", "team_id", "role", "nationality"],
    "matches": ["match_id", "season", "team1_id", "team2_id", "winner_id", "venue", "date"],
    "batting_stats": ["stat_id", "player_id", "match_id", "runs", "balls", "fours", "sixes", "strike_rate"],
}

SEED_SQL = """
CREATE TABLE teams (
    team_id INTEGER PRIMARY KEY,
    team_name TEXT NOT NULL,
    city TEXT NOT NULL,
    titles INTEGER DEFAULT 0
);

CREATE TABLE players (
    player_id INTEGER PRIMARY KEY,
    player_name TEXT NOT NULL,
    team_id INTEGER,
    role TEXT,
    nationality TEXT,
    FOREIGN KEY (team_id) REFERENCES teams(team_id)
);

CREATE TABLE matches (
    match_id INTEGER PRIMARY KEY,
    season INTEGER,
    team1_id INTEGER,
    team2_id INTEGER,
    winner_id INTEGER,
    venue TEXT,
    date TEXT,
    FOREIGN KEY (team1_id) REFERENCES teams(team_id),
    FOREIGN KEY (team2_id) REFERENCES teams(team_id),
    FOREIGN KEY (winner_id) REFERENCES teams(team_id)
);

CREATE TABLE batting_stats (
    stat_id INTEGER PRIMARY KEY,
    player_id INTEGER,
    match_id INTEGER,
    runs INTEGER DEFAULT 0,
    balls INTEGER DEFAULT 0,
    fours INTEGER DEFAULT 0,
    sixes INTEGER DEFAULT 0,
    strike_rate REAL DEFAULT 0.0,
    FOREIGN KEY (player_id) REFERENCES players(player_id),
    FOREIGN KEY (match_id) REFERENCES matches(match_id)
);

INSERT INTO teams VALUES
(1, 'Mumbai Indians', 'Mumbai', 5),
(2, 'Chennai Super Kings', 'Chennai', 5),
(3, 'Kolkata Knight Riders', 'Kolkata', 3),
(4, 'Royal Challengers Bengaluru', 'Bengaluru', 0),
(5, 'Delhi Capitals', 'Delhi', 0),
(6, 'Rajasthan Royals', 'Jaipur', 2),
(7, 'Sunrisers Hyderabad', 'Hyderabad', 1),
(8, 'Punjab Kings', 'Mohali', 0);

INSERT INTO players VALUES
(1, 'Rohit Sharma', 1, 'Batsman', 'Indian'),
(2, 'Jasprit Bumrah', 1, 'Bowler', 'Indian'),
(3, 'Suryakumar Yadav', 1, 'Batsman', 'Indian'),
(4, 'MS Dhoni', 2, 'Wicket-keeper', 'Indian'),
(5, 'Ravindra Jadeja', 2, 'All-rounder', 'Indian'),
(6, 'Ruturaj Gaikwad', 2, 'Batsman', 'Indian'),
(7, 'Shreyas Iyer', 3, 'Batsman', 'Indian'),
(8, 'Andre Russell', 3, 'All-rounder', 'West Indian'),
(9, 'Sunil Narine', 3, 'All-rounder', 'West Indian'),
(10, 'Virat Kohli', 4, 'Batsman', 'Indian'),
(11, 'Faf du Plessis', 4, 'Batsman', 'South African'),
(12, 'Glenn Maxwell', 4, 'All-rounder', 'Australian'),
(13, 'Rishabh Pant', 5, 'Wicket-keeper', 'Indian'),
(14, 'Axar Patel', 5, 'All-rounder', 'Indian'),
(15, 'Sanju Samson', 6, 'Wicket-keeper', 'Indian'),
(16, 'Jos Buttler', 6, 'Batsman', 'English'),
(17, 'Yuzvendra Chahal', 6, 'Bowler', 'Indian'),
(18, 'Heinrich Klaasen', 7, 'Wicket-keeper', 'South African'),
(19, 'Pat Cummins', 7, 'All-rounder', 'Australian'),
(20, 'Shikhar Dhawan', 8, 'Batsman', 'Indian');

INSERT INTO matches VALUES
(1, 2023, 1, 2, 1, 'Wankhede Stadium', '2023-04-01'),
(2, 2023, 3, 4, 4, 'Eden Gardens', '2023-04-02'),
(3, 2023, 5, 6, 6, 'Arun Jaitley Stadium', '2023-04-03'),
(4, 2023, 7, 8, 7, 'Rajiv Gandhi Stadium', '2023-04-04'),
(5, 2023, 1, 3, 1, 'Wankhede Stadium', '2023-04-08'),
(6, 2023, 2, 4, 2, 'Chepauk Stadium', '2023-04-09'),
(7, 2023, 5, 7, 7, 'Arun Jaitley Stadium', '2023-04-10'),
(8, 2023, 6, 8, 6, 'Sawai Mansingh Stadium', '2023-04-11'),
(9, 2023, 1, 4, 4, 'Wankhede Stadium', '2023-04-15'),
(10, 2023, 2, 3, 2, 'Chepauk Stadium', '2023-04-16'),
(11, 2023, 7, 6, 6, 'Rajiv Gandhi Stadium', '2023-04-17'),
(12, 2023, 5, 8, 5, 'Arun Jaitley Stadium', '2023-04-18'),
(13, 2023, 1, 6, 1, 'Wankhede Stadium', '2023-04-22'),
(14, 2023, 2, 7, 2, 'Chepauk Stadium', '2023-04-23'),
(15, 2023, 3, 8, 3, 'Eden Gardens', '2023-04-24'),
(16, 2023, 4, 5, 4, 'Chinnaswamy Stadium', '2023-04-25'),
(17, 2023, 1, 7, 7, 'Wankhede Stadium', '2023-04-29'),
(18, 2023, 2, 5, 2, 'Chepauk Stadium', '2023-04-30'),
(19, 2023, 3, 6, 3, 'Eden Gardens', '2023-05-01'),
(20, 2023, 4, 8, 4, 'Chinnaswamy Stadium', '2023-05-02');

INSERT INTO batting_stats VALUES
(1, 1, 1, 65, 48, 7, 3, 135.4),
(2, 3, 1, 83, 55, 6, 5, 150.9),
(3, 4, 2, 22, 18, 2, 1, 122.2),
(4, 10, 2, 72, 54, 8, 2, 133.3),
(5, 15, 3, 48, 38, 5, 1, 126.3),
(6, 16, 3, 91, 58, 9, 5, 156.9),
(7, 18, 4, 67, 42, 5, 4, 159.5),
(8, 1, 5, 43, 36, 4, 2, 119.4),
(9, 8, 5, 54, 28, 3, 6, 192.9),
(10, 6, 6, 88, 62, 10, 3, 141.9),
(11, 19, 7, 35, 22, 2, 3, 159.1),
(12, 16, 8, 107, 67, 12, 6, 159.7),
(13, 10, 9, 55, 44, 6, 1, 125.0),
(14, 11, 9, 79, 52, 8, 4, 151.9),
(15, 4, 10, 31, 28, 3, 0, 110.7),
(16, 6, 10, 92, 60, 11, 4, 153.3),
(17, 16, 11, 58, 40, 5, 3, 145.0),
(18, 3, 13, 121, 76, 13, 7, 159.2),
(19, 10, 14, 82, 58, 9, 3, 141.4),
(20, 9, 15, 47, 32, 4, 3, 146.9);
"""
