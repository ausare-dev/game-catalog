-- Создание базы данных
CREATE DATABASE IF NOT EXISTS games_store CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE games_store;

-- Создание таблицы игр
CREATE TABLE IF NOT EXISTS games (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    released DATE,
    poster VARCHAR(255),
    rating FLOAT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Вставка тестовых данных (10 игр)
INSERT INTO games (slug, name, description, released, poster, rating) VALUES
('the-witcher-3', 'The Witcher 3: Wild Hunt', 'Отправляйтесь в путешествие по огромному фантастическому миру, полному значимых выборов, захватывающих историй и незабываемых персонажей.', '2015-05-19', '/images/witcher3.jpg', 9.3),
('cyberpunk-2077', 'Cyberpunk 2077', 'Приключенческая ролевая игра с открытым миром, действие которой происходит в мегаполисе Найт-Сити.', '2020-12-10', '/images/cyberpunk.jpg', 7.2),
('red-dead-redemption-2', 'Red Dead Redemption 2', 'Эпическая история о жизни вне закона Артура Моргана и банды Ван дер Линде.', '2018-10-26', '/images/rdr2.jpg', 9.7),
('gta-v', 'Grand Theft Auto V', 'Откройте для себя Лос-Сантос и округ Блэйн с тремя уникальными героями.', '2013-09-17', '/images/gtav.jpg', 9.1),
('minecraft', 'Minecraft', 'Игра-песочница, которая позволяет строить конструкции из текстурированных кубов в 3D-мире.', '2011-11-18', '/images/minecraft.jpg', 8.2),
('god-of-war', 'God of War', 'Кратос и его сын Атрей отправляются в опасное путешествие.', '2018-04-20', '/images/gow.jpg', 9.4),
('horizon-zero-dawn', 'Horizon Zero Dawn', 'Алой исследует мир, захваченный машинами в далеком будущем.', '2017-02-28', '/images/horizon.jpg', 8.9),
('the-last-of-us-2', 'The Last of Us Part II', 'Эмоциональное продолжение истории о выживании в мире зомби.', '2020-06-19', '/images/tlou2.jpg', 8.7),
('spider-man', 'Marvel\'s Spider-Man', 'Станьте Человеком-пауком и защитите Нью-Йорк от преступности.', '2018-09-07', '/images/spiderman.jpg', 8.8),
('assassins-creed-valhalla', 'Assassin\'s Creed Valhalla', 'Играйте за викинга Эйвора и ведите свой клан к славе.', '2020-11-10', '/images/acvalhalla.jpg', 8.1);