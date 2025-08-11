-- Рекурсивно находим все подразделения, начиная от подразделения сотрудника с id = 710253
WITH RecursiveSubs AS (
    -- 1 уровень: соединить таблицы и выбрать сотрудника 710253
    SELECT
        s.id,
        s.name,
        s.parent_id,
        0 AS sub_level
    FROM subdivisions s
    JOIN collaborators c ON c.subdivision_id = s.id
    WHERE c.id = 710253

    UNION ALL

    -- Остальные уровни: дочерние подразделения найденных подразделений
    SELECT
        s.id,
        s.name,
        s.parent_id,
        rs.sub_level + 1
    FROM subdivisions s
    INNER JOIN RecursiveSubs rs ON s.parent_id = rs.id
)

-- Собираем сотрудников из найденных подразделений
, Colls AS (
    SELECT
        c.id AS col_id,
        c.name AS col_name,
        c.subdivision_id,
        c.age,
        rs.name AS sub_name,
        rs.sub_level
    FROM RecursiveSubs rs
    INNER JOIN collaborators c ON c.subdivision_id = rs.id
    WHERE c.age < 40
      AND c.subdivision_id NOT IN (100055, 100059)
)

-- Подсчёт количества сотрудников в каждом подразделении
SELECT
    col_id AS id,
    col_name AS name,
    sub_name,
    subdivision_id AS sub_id,
    sub_level,
    COUNT(*) OVER (PARTITION BY subdivision_id) AS colls_count
FROM Colls
ORDER BY sub_level ASC;