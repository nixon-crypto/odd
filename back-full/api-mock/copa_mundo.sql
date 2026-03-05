create database copa_mundo;

use copa_mundo;

create table selecoes(
	id int auto_increment primary key,
    selecao varchar (100) not null,
    grupo char(1) not null
);

select * from selecoes;

insert into selecoes(selecao, grupo) values
	('Brasil', 'A'),
    ('França', 'B'),
    ('Ilhas Salomão', 'C'),
    ('Nigéria', 'D'),
    ('Nova Zelândia', 'E'),
    ('Japão', 'C');