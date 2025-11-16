CREATE DATABASE IF NOT EXISTS datapace;

USE datapace;

CREATE TABLE IF NOT EXISTS users (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(32) NOT NULL,
  password VARCHAR(32) NOT NULL,
  height FLOAT NOT NULL,
  weight FLOAT NOT NULL,
  UNIQUE (name)
);

CREATE TABLE IF NOT EXISTS followings (
  user_id INT NOT NULL,
  follow_id INT NOT NULL,
  PRIMARY KEY (user_id, follow_id),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  FOREIGN KEY (follow_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS leaderboards (
  user_id INT NOT NULL,
  metric ENUM ('DISTANCE', 'CALORIES', 'STEPS') NOT NULL,
  value FLOAT NOT NULL,
  date DATE NOT NULL DEFAULT (CURRENT_DATE),
  PRIMARY KEY (user_id, metric, date),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS routes (
  id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  name VARCHAR(32) NOT NULL,
  distance FLOAT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS locations (
  route_id INT NOT NULL,
  name VARCHAR(32) NOT NULL,
  sequence INT UNSIGNED NOT NULL,
  PRIMARY KEY (route_id, sequence),
  FOREIGN KEY (route_id) REFERENCES routes (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS runs (
  user_id INT NOT NULL,
  route_id INT NOT NULL,
  date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  duration_seconds INT UNSIGNED NOT NULL,
  calories FLOAT NOT NULL,
  steps INT UNSIGNED NOT NULL,
  avg_heart_rate TINYINT UNSIGNED NOT NULL,
  PRIMARY KEY (user_id, date),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  FOREIGN KEY (route_id) REFERENCES routes (id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS subscription_details (
  plan ENUM ('MONTHLY', 'YEARLY') NOT NULL PRIMARY KEY,
  price FLOAT NOT NULL,
  duration_days INT UNSIGNED NOT NULL
);

INSERT INTO
  subscription_details
VALUES
  ('MONTHLY', 31, 100),
  ('YEARLY', 365, 1000);

CREATE TABLE IF NOT EXISTS subscriptions (
  user_id INT NOT NULL,
  plan ENUM ('MONTHLY', 'YEARLY') NOT NULL,
  method ENUM ('CASH', 'CARD'),
  start_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  end_date DATETIME NOT NULL,
  PRIMARY KEY (user_id, start_date),
  FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  FOREIGN KEY (plan) REFERENCES subscription_details (plan) ON DELETE CASCADE
);

DROP TRIGGER IF EXISTS leaderboards_update;

DELIMITER //
CREATE TRIGGER leaderboards_update AFTER INSERT ON runs FOR EACH ROW BEGIN

INSERT INTO
  leaderboards
SELECT
  NEW.user_id,
  'DISTANCE',
  distance,
  NEW.date
FROM
  routes
WHERE
  id = NEW.route_id ON DUPLICATE KEY
UPDATE value = value + distance;

INSERT INTO
  leaderboards
VALUES
  (NEW.user_id, 'CALORIES', NEW.calories, NEW.date) ON DUPLICATE KEY
UPDATE value = value + NEW.calories;

INSERT INTO
  leaderboards
VALUES
  (NEW.user_id, 'STEPS', NEW.steps, NEW.date) ON DUPLICATE KEY
UPDATE value = value + NEW.steps;
END //
DELIMITER ;

DROP TRIGGER IF EXISTS subscription_insert;

DELIMITER //
CREATE TRIGGER subscription_insert BEFORE INSERT ON subscriptions FOR EACH ROW BEGIN

DECLARE last_end DATETIME;

SELECT
  MAX(end_date) INTO last_end
FROM
  subscriptions
WHERE
  user_id = NEW.user_id;

IF last_end IS NOT NULL
AND last_end > NEW.start_date THEN
SET
  NEW.start_date = last_end;

END IF;

SET
  NEW.end_date = DATE_ADD(
    NEW.start_date,
    INTERVAL(
      SELECT
        duration_days
      FROM
        subscription_details
      WHERE
        plan = NEW.plan
    ) DAY
  );
END //
DELIMITER ;

INSERT INTO
  users (name, password, height, weight)
VALUES
  ('Alpha', '123', 1.9, 60),
  ('Bravo', '123', 1.8, 61),
  ('Charlie', '123', 1.7, 62),
  ('Delta', '123', 1.6, 63),
  ('Echo', '123', 1.5, 64),
  ('Foxtrot', '123', 1.4, 65),
  ('Golf', '123', 1.3, 66),
  ('Hotel', '123', 1.2, 67),
  ('India', '123', 1.1, 68),
  ('Juliet', '123', 1, 69);

INSERT INTO
  followings
VALUES
  (1, 2),
  (1, 3),
  (2, 3),
  (2, 4),
  (3, 4),
  (3, 5),
  (4, 5),
  (4, 6),
  (5, 6),
  (5, 7),
  (6, 7),
  (6, 8),
  (7, 8),
  (7, 9),
  (8, 9),
  (8, 10),
  (9, 10),
  (9, 1),
  (10, 1),
  (10, 2);

INSERT INTO
  routes (user_id, name, distance)
VALUES
  (1, 'Caloocan Trail', 10),
  (1, 'Malabon Steets', 9),
  (2, 'Muntinlupa Towns', 8),
  (2, 'Pasay Places', 7),
  (3, 'Quezon City Restos', 6),
  (3, 'Valenzuela Trees', 5),
  (4, 'Las Pinas Homes', 4),
  (4, 'Mandaluyong Shops', 3),
  (5, 'Navotas Paths', 2),
  (5, 'Pasig Walks', 1);

INSERT INTO
  locations
VALUES
  (1, 'Jollibee', 1),
  (1, 'Petron', 2),
  (1, 'Burger King', 3),
  (2, 'Caltex', 1),
  (2, 'McDonald\'s', 2),
  (3, 'KFC', 1),
  (3, 'Shell', 2),
  (3, 'Petron', 3),
  (4, 'Burger King', 1),
  (4, 'Mang Inasal', 2),
  (5, 'Chowking', 1),
  (5, 'Greenwich', 2),
  (5, 'Wendy\'s', 3),
  (6, 'Jollibee', 1),
  (6, 'Caltex', 2),
  (7, 'Shell', 1),
  (7, 'McDonald\'s', 2),
  (7, 'Burder King', 3),
  (8, 'Mang Inasal', 1),
  (8, 'Jollibee', 2),
  (9, 'Chowking', 1),
  (9, 'Petron', 2),
  (9, 'Caltex', 3),
  (10, 'KFC', 1),
  (10, 'Jollibee', 2);

INSERT INTO
  runs
VALUES
  (1, 1, '2025-01-01', 3600, 100, 500, 100),
  (1, 2, '2025-02-05', 3500, 99, 499, 101),
  (1, 3, '2025-03-10', 3400, 98, 498, 102),
  (1, 4, '2025-04-20', 3300, 97, 497, 103);

INSERT INTO
  runs (
    user_id,
    route_id,
    duration_seconds,
    calories,
    steps,
    avg_heart_rate
  )
VALUES
  (1, 5, 3200, 96, 496, 104),
  (2, 1, 3600, 100, 500, 100),
  (3, 2, 3500, 99, 499, 101),
  (4, 3, 3400, 98, 498, 102),
  (5, 4, 3300, 97, 497, 103),
  (6, 5, 3200, 96, 496, 104);

INSERT INTO
  subscriptions (user_id, plan, method, start_date)
VALUES
  (1, 'MONTHLY', 'CARD', '2023-01-01'),
  (1, 'YEARLY', 'CARD', '2024-03-05'),
  (1, 'MONTHLY', 'CARD', '2025-01-01'),
  (1, 'MONTHLY', 'CASH', '2025-02-20'),
  (1, 'MONTHLY', 'CARD', '2025-10-01'),
  (2, 'MONTHLY', 'CARD', '2023-01-01'),
  (3, 'YEARLY', 'CARD', '2024-03-05'),
  (4, 'MONTHLY', 'CARD', '2025-01-01'),
  (5, 'MONTHLY', 'CASH', '2025-02-20'),
  (6, 'MONTHLY', 'CARD', '2025-10-01');
