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
  NEW.end_date = DATE_ADD (
    NEW.start_date,
    INTERVAL(
      SELECT
        duration_days INTO duration_days
      FROM
        subscription_details
      WHERE
        plan = NEW.plan
    ) DAY
  );
