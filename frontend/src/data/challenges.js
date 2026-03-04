/**
 * challenges.js — All SQL challenges with hints and expected output shapes.
 * Each challenge has 3 progressive hints and expected column names.
 */

export const CHALLENGES = {
  ipl: [
    {
      id: 'ipl_1',
      title: 'Big Hitters',
      description: 'Find all players who scored more than 500 total runs across all matches. Show their name and total runs, ordered by runs descending.',
      difficulty: 'Easy',
      expectedColumns: ['player_name', 'total_runs'],
      hints: [
        'Think about using SUM() to add up runs per player, and GROUP BY to group by player.',
        'You need to JOIN batting_stats with players. Try: SELECT p.player_name, SUM(b.runs) as total_runs FROM players p JOIN batting_stats b ON ...',
        'Full structure: SELECT p.player_name, SUM(b.runs) as total_runs FROM players p JOIN batting_stats b ON p.player_id = b.player_id GROUP BY p.player_id HAVING total_runs > 500 ORDER BY total_runs DESC',
      ],
    },
    {
      id: 'ipl_2',
      title: 'Foreign Legion',
      description: "List all non-Indian players along with their team name and role. Order by team name.",
      difficulty: 'Easy',
      expectedColumns: ['player_name', 'nationality', 'team_name', 'role'],
      hints: [
        "Use WHERE nationality != 'Indian' to filter foreign players.",
        'You need to JOIN players with teams on team_id. SELECT player_name, nationality, team_name, role FROM players JOIN teams ...',
        "SELECT p.player_name, p.nationality, t.team_name, p.role FROM players p JOIN teams t ON p.team_id = t.team_id WHERE p.nationality != 'Indian' ORDER BY t.team_name",
      ],
    },
    {
      id: 'ipl_3',
      title: 'Team Win Counts',
      description: 'List each team with their total number of wins in 2023, ordered by wins descending. Include teams with 0 wins.',
      difficulty: 'Medium',
      expectedColumns: ['team_name', 'wins'],
      hints: [
        'The winner_id in matches table tells you who won. You need to COUNT how many times each team appears as winner.',
        'JOIN matches with teams on winner_id = team_id, then GROUP BY team. Use COUNT(*) for wins.',
        'SELECT t.team_name, COUNT(m.match_id) as wins FROM teams t LEFT JOIN matches m ON t.team_id = m.winner_id AND m.season = 2023 GROUP BY t.team_id ORDER BY wins DESC',
      ],
    },
    {
      id: 'ipl_4',
      title: 'Century Club',
      description: 'Find all instances where a player scored 100 or more runs in a single match. Show player name, runs, and the match venue.',
      difficulty: 'Medium',
      expectedColumns: ['player_name', 'runs', 'venue'],
      hints: [
        'You need to look at batting_stats where runs >= 100, then join with players and matches.',
        'Three-table JOIN: batting_stats JOIN players JOIN matches. Filter with WHERE b.runs >= 100.',
        'SELECT p.player_name, b.runs, m.venue FROM batting_stats b JOIN players p ON b.player_id = p.player_id JOIN matches m ON b.match_id = m.match_id WHERE b.runs >= 100 ORDER BY b.runs DESC',
      ],
    },
    {
      id: 'ipl_5',
      title: 'Top Scorer Per Team',
      description: 'Find the highest run-scorer for each team. Show team name, player name, and their total runs. Use a subquery or window function.',
      difficulty: 'Hard',
      expectedColumns: ['team_name', 'player_name', 'total_runs'],
      hints: [
        'First aggregate total runs per player (SUM), then find the MAX per team. Think about using a subquery or CTE.',
        'With a CTE: WITH player_runs AS (SELECT player_id, SUM(runs) as total_runs FROM batting_stats GROUP BY player_id) — then join this back to get team info.',
        `WITH player_runs AS (
  SELECT p.player_id, p.player_name, p.team_id, SUM(b.runs) as total_runs
  FROM players p JOIN batting_stats b ON p.player_id = b.player_id
  GROUP BY p.player_id
),
ranked AS (
  SELECT *, RANK() OVER (PARTITION BY team_id ORDER BY total_runs DESC) as rn
  FROM player_runs
)
SELECT t.team_name, r.player_name, r.total_runs
FROM ranked r JOIN teams t ON r.team_id = t.team_id
WHERE rn = 1 ORDER BY total_runs DESC`,
      ],
    },
  ],

  bollywood: [
    {
      id: 'bolly_1',
      title: 'Blockbuster List',
      description: "Find all movies that were declared 'Blockbuster' or 'All-Time Blockbuster'. Show movie title, total collection, and verdict.",
      difficulty: 'Easy',
      expectedColumns: ['title', 'total_crores', 'verdict'],
      hints: [
        "Use WHERE verdict IN (...) or WHERE verdict LIKE '%Blockbuster%' to filter.",
        'JOIN movies with box_office on movie_id. Then filter by verdict.',
        "SELECT m.title, b.total_crores, b.verdict FROM movies m JOIN box_office b ON m.movie_id = b.movie_id WHERE b.verdict LIKE '%Blockbuster%' ORDER BY b.total_crores DESC",
      ],
    },
    {
      id: 'bolly_2',
      title: 'Budget vs Collection',
      description: 'Show each movie with its budget and total collection. Calculate the ROI (return on investment) as total_crores / budget_crores. Order by ROI descending.',
      difficulty: 'Easy',
      expectedColumns: ['title', 'budget_crores', 'total_crores', 'roi'],
      hints: [
        'You can do arithmetic directly in SELECT: total_crores / budget_crores AS roi.',
        'JOIN movies and box_office. In SELECT, add: ROUND(b.total_crores / m.budget_crores, 2) AS roi',
        'SELECT m.title, m.budget_crores, b.total_crores, ROUND(b.total_crores / m.budget_crores, 2) AS roi FROM movies m JOIN box_office b ON m.movie_id = b.movie_id ORDER BY roi DESC',
      ],
    },
    {
      id: 'bolly_3',
      title: 'Genre Performance',
      description: 'For each genre, find the average total collection and number of movies. Only include genres with more than 1 movie. Order by average collection descending.',
      difficulty: 'Medium',
      expectedColumns: ['genre', 'movie_count', 'avg_collection'],
      hints: [
        'GROUP BY genre on the movies table joined with box_office. Use AVG() and COUNT().',
        'Use HAVING COUNT(*) > 1 to filter genres with more than 1 movie.',
        'SELECT m.genre, COUNT(*) as movie_count, ROUND(AVG(b.total_crores), 1) as avg_collection FROM movies m JOIN box_office b ON m.movie_id = b.movie_id GROUP BY m.genre HAVING COUNT(*) > 1 ORDER BY avg_collection DESC',
      ],
    },
    {
      id: 'bolly_4',
      title: 'Opening Weekend Stars',
      description: 'Find movies where opening day collection was more than 10% of total collection. These are front-loaded films. Show title, opening day %, and verdict.',
      difficulty: 'Medium',
      expectedColumns: ['title', 'opening_day_pct', 'verdict'],
      hints: [
        'Calculate percentage as: (opening_day_crores * 100.0) / total_crores',
        'Use HAVING or WHERE on the calculated percentage. You can use a subquery or just compute inline.',
        'SELECT m.title, ROUND(b.opening_day_crores * 100.0 / b.total_crores, 1) AS opening_day_pct, b.verdict FROM movies m JOIN box_office b ON m.movie_id = b.movie_id WHERE (b.opening_day_crores * 100.0 / b.total_crores) > 10 ORDER BY opening_day_pct DESC',
      ],
    },
    {
      id: 'bolly_5',
      title: 'Director Scorecard',
      description: 'For each director, show their movies ranked by total collection (using RANK window function). Include director, movie title, total collection, and rank.',
      difficulty: 'Hard',
      expectedColumns: ['director', 'title', 'total_crores', 'rank'],
      hints: [
        'Window functions: RANK() OVER (PARTITION BY director ORDER BY total_crores DESC)',
        'You need to JOIN movies with box_office first, then apply the window function in SELECT.',
        'SELECT m.director, m.title, b.total_crores, RANK() OVER (PARTITION BY m.director ORDER BY b.total_crores DESC) AS rank FROM movies m JOIN box_office b ON m.movie_id = b.movie_id ORDER BY m.director, rank',
      ],
    },
  ],

  zomato: [
    {
      id: 'zom_1',
      title: 'Top Rated Restaurants',
      description: 'Find all restaurants with a rating of 4.4 or above. Show the restaurant name, city, cuisine, and rating. Order by rating descending.',
      difficulty: 'Easy',
      expectedColumns: ['name', 'city', 'cuisine', 'rating'],
      hints: [
        'This is a simple SELECT with WHERE on the restaurants table.',
        'SELECT name, city, cuisine, rating FROM restaurants WHERE rating >= 4.4',
        'SELECT name, city, cuisine, rating FROM restaurants WHERE rating >= 4.4 ORDER BY rating DESC',
      ],
    },
    {
      id: 'zom_2',
      title: 'Delhi Food Scene',
      description: "List all delivered orders from Delhi restaurants with total amount > 200. Show customer name, restaurant name, item name, and total amount.",
      difficulty: 'Easy',
      expectedColumns: ['customer_name', 'restaurant_name', 'item_name', 'total_amount'],
      hints: [
        "You need to JOIN 4 tables: orders, customers, restaurants, items. Filter by restaurant city = 'Delhi' and status = 'Delivered'.",
        "JOIN orders with customers (customer_id), restaurants (restaurant_id), items (item_id). WHERE r.city = 'Delhi' AND o.status = 'Delivered' AND o.total_amount > 200",
        "SELECT c.name as customer_name, r.name as restaurant_name, i.item_name, o.total_amount FROM orders o JOIN customers c ON o.customer_id = c.customer_id JOIN restaurants r ON o.restaurant_id = r.restaurant_id JOIN items i ON o.item_id = i.item_id WHERE r.city = 'Delhi' AND o.status = 'Delivered' AND o.total_amount > 200",
      ],
    },
    {
      id: 'zom_3',
      title: 'Revenue by Restaurant',
      description: 'Calculate total revenue per restaurant from delivered orders. Show restaurant name, city, order count, and total revenue. Order by revenue descending.',
      difficulty: 'Medium',
      expectedColumns: ['restaurant_name', 'city', 'order_count', 'total_revenue'],
      hints: [
        "GROUP BY restaurant. SUM(total_amount) for revenue, COUNT(*) for order count. Filter WHERE status = 'Delivered'.",
        'JOIN orders with restaurants. GROUP BY restaurant_id. Use HAVING or just ORDER BY.',
        "SELECT r.name as restaurant_name, r.city, COUNT(*) as order_count, SUM(o.total_amount) as total_revenue FROM orders o JOIN restaurants r ON o.restaurant_id = r.restaurant_id WHERE o.status = 'Delivered' GROUP BY r.restaurant_id ORDER BY total_revenue DESC",
      ],
    },
    {
      id: 'zom_4',
      title: 'Power Customers',
      description: 'Find customers who have ordered more than 2 times AND given an average rating above 4. Show their name, city, order count, and average rating.',
      difficulty: 'Medium',
      expectedColumns: ['name', 'city', 'order_count', 'avg_rating'],
      hints: [
        'GROUP BY customer in the orders table. Use COUNT() and AVG(rating). Apply HAVING for both conditions.',
        'JOIN orders with customers. HAVING COUNT(*) > 2 AND AVG(rating) > 4',
        'SELECT c.name, c.city, COUNT(*) as order_count, ROUND(AVG(o.rating), 1) as avg_rating FROM orders o JOIN customers c ON o.customer_id = c.customer_id WHERE o.rating IS NOT NULL GROUP BY c.customer_id HAVING COUNT(*) > 2 AND AVG(o.rating) > 4 ORDER BY order_count DESC',
      ],
    },
    {
      id: 'zom_5',
      title: 'Most Popular Item Per Restaurant',
      description: 'For each restaurant, find the item that was ordered the most times. Use a window function or subquery. Show restaurant name, item name, and order count.',
      difficulty: 'Hard',
      expectedColumns: ['restaurant_name', 'item_name', 'order_count'],
      hints: [
        'First count orders per restaurant+item combination. Then find the max per restaurant. A CTE makes this clean.',
        'CTE approach: WITH item_counts AS (SELECT restaurant_id, item_id, COUNT(*) as cnt FROM orders GROUP BY restaurant_id, item_id), then RANK() OVER (PARTITION BY restaurant_id ORDER BY cnt DESC)',
        `WITH item_counts AS (
  SELECT o.restaurant_id, o.item_id, COUNT(*) as order_count
  FROM orders o GROUP BY o.restaurant_id, o.item_id
),
ranked AS (
  SELECT *, RANK() OVER (PARTITION BY restaurant_id ORDER BY order_count DESC) as rn
  FROM item_counts
)
SELECT r.name as restaurant_name, i.item_name, rc.order_count
FROM ranked rc
JOIN restaurants r ON rc.restaurant_id = r.restaurant_id
JOIN items i ON rc.item_id = i.item_id
WHERE rc.rn = 1 ORDER BY rc.order_count DESC`,
      ],
    },
  ],
}

export const DATASET_INFO = {
  ipl: {
    name: 'IPL Cricket',
    emoji: '🏏',
    description: 'IPL 2023 season data — teams, players, matches and batting stats',
    tables: ['teams', 'players', 'matches', 'batting_stats'],
    color: '#f97316',
  },
  bollywood: {
    name: 'Bollywood Box Office',
    emoji: '🎬',
    description: 'Bollywood 2022-23 releases with cast, budget and collection data',
    tables: ['movies', 'actors', 'movie_cast', 'box_office'],
    color: '#a855f7',
  },
  zomato: {
    name: 'Zomato Orders',
    emoji: '🍛',
    description: 'Food delivery orders from Delhi, Mumbai & Bengaluru restaurants',
    tables: ['customers', 'restaurants', 'items', 'orders'],
    color: '#ef4444',
  },
}
