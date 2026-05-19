-- SEED  casamento tematico


INSERT INTO usuario (idusuario,nome,perfil, cpf, email, senha) VALUES
(1,'Rojer','Administrador', '12345678901', 'admin@casamentotem.com', '$2b$12$4Rv/2mJ3Sc9T3w6bVzsXm.I7AHmrNnhsq.t4kZ5K6AAyixZLdzoPK'),
(2,'Maria','Cerimonialista', '10987654321', 'recepcao@wedding.com', '$2b$12$LDN9gKle8l22hZ.9fky4UOzFLzTe.v1UkeB9KSDIajnzV.n.BMi7m'),
(3,'ana','noiva', '109845656', 'noiva@casamento.com', '$2b$12$r9gryOjzTpU4baEWl.wLb.bmrLOcCPs7XFms558Idr0JD2u.WZDJ2'),
(4,'vitor','noivo', '109834556', 'noivo@casasadhf.com', '$2b$12$hJhhut4vyHkQ4O4lS0Gxge7G/jZ0IaI3lQB7q5WPJi2ssNDbgbPU2');

INSERT INTO evento (idevento, nome, date_time, cidade,bairro,rua,numero)
VALUES (1,'casamento tematico','04/22/2026 00:00:00','porto alegre','pinheiro','joao de oliveira',220);

INSERT INTO convidado 
(idconvidado,nome,email,perfil,evento_idevento,status)
VALUES
(
        1,
        'Brayan Abreu',
        'xcastro@example.net',
        'amigos',
        1,
        'naoconfirmado'
    ),
(
        2,
        'Ana da Paz',
        'lmoreira@example.org',
        'amigos',
        1,
        'naoconfirmado'
    ),
(
        3,
        'Srta. Ana Júlia Novaes',
        'maysa65@example.com',
        'familiar',
        1,
        'naoconfirmado'
    ),
(
        4,
        'Josué Moura',
        'ana-luizanascimento@example.org',
        'amigos',
        1,
        'naoconfirmado'
    ),
(
        5,
        'Dr. Antônio Cunha',
        'davi-luizmendes@example.org',
        'administracao',
        1,
        'naoconfirmado'
    ),
(
        6,
        'Heloisa Pimenta',
        'paulo87@example.net',
        'administracao',
        1,
        'naoconfirmado'
    ),
(
        7,
        'Carlos Eduardo Fogaça',
        'marinacirino@example.com',
        'amigos',
        1,
        'naoconfirmado'
    ),
(
        8,
        'Isis Mendonça',
        'bguerra@example.org',
        'familiar',
        1,
        'naoconfirmado'
    ),
(
        9,
        'Cecília Pimenta',
        'cmelo@example.net',
        'administracao',
        1,
        'naoconfirmado'
    ),
(
        10,
        'Léo Alves',
        'dsouza@example.com',
        'amigos',
        1,
        'naoconfirmado'
    ),
(
        11,
        'Maria Vitória Ribeiro',
        'jose-miguel60@example.org',
        'amigos',
        1,
        'naoconfirmado'
    ),
(
        12,
        'Noah Novais',
        'rodrigomoreira@example.org',
        'familiar',
        1,
        'naoconfirmado'
    ),
(
        13,
        'Srta. Emanuella Caldeira',
        'laiscasa-grande@example.net',
        'administracao',
        1,
        'naoconfirmado'
    ),
(
        14,
        'Dra. Hadassa da Luz',
        'ana-ceciliasiqueira@example.com',
        'familiar',
        1,
        'naoconfirmado'
    );

INSERT INTO log (idlogin_log,date_time,usuario_idusuario)
VALUES
(
        1,
        '2005-03-08 07:24:46',              
        1
        ),
(
        2,
        '1999-09-05 12:34:35',              
        1
        ),
(
        3,
        '1999-06-24 00:45:25',              
        1
        ),
(
        4,
        '2023-11-08 06:16:29',              
        1
        ),
(
        5,
        '2012-08-27 06:04:58',              
        1
        ),
(
        6,
        '1999-08-01 10:44:50',              
        1
        ),
(
        7,
        '1986-01-31 19:35:47',              
        1
        ),
(
        8,
        '1985-08-13 07:41:50',              
        1
        ),
(
        9,
        '2015-06-05 10:09:57',              
        1
        ),
(
        10,
        '1989-04-03 15:40:24',              
        1
        ),
(
        11,
        '1992-06-06 07:07:50',              
        1
        ),
(
        12,
        '2019-08-29 02:51:20',              
        1
        ),
(
        13,
        '1997-04-10 16:31:40',              
        1
        ),
(
        14,
        '2024-02-20 23:08:17',              
        1
        );
