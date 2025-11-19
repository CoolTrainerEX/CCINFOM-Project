  -- mysqldump -u root -p --databases datapace > datapace_dump.sql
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
