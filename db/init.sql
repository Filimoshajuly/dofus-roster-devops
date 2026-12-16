CREATE TABLE IF NOT EXISTS characters (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    class VARCHAR(50),
    level INT,
    achievements INT,
    alignment VARCHAR(20)
);

INSERT INTO characters (name, class, level, achievements, alignment) VALUES
('VeraShadow', 'Pandawa', 60, 200, 'Bonta'),
('FiraClaw', 'Huppermage', 50, 160, 'Brâkmar'),
('MokaBlaze', 'Eniripsa', 60, 150, 'Neutre'),
('XyloDust', 'Ecaflip', 55, 135, 'Bonta'),
('RikoGale', 'Xelor', 50, 120, 'Brâkmar'),
('RoboGale', 'Feca', 45, 110, 'Bonta'),
('LunaFang', 'Sacrieur', 38, 95, 'Neutre'),
('TikiShade', 'Iop', 40, 85, 'Brâkmar'),
('ZaraMoon', 'Roublard', 48, 80, 'Bonta'),
('VicoStorm', 'Cra', 30, 45, 'Neutre'),
('TikiClaw', 'Osamodas', 25, 30, 'Brâkmar');
