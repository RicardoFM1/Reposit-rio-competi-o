# Senac-Wedding

O sistema desenvolvido apresenta uma API completa de convidados, checkins e entre outros. O intuito é ser uma API funcional para o sistema do Senac Wedding.

---

# Backend:


# Bibliotecas utilizadas:

```
{
    "require": {
        "firebase/php-jwt": "^7.1",
        "vlucas/phpdotenv": "^5.6",
        "respect/validation": "^2.4"
    }
}


```

# Ferramentas utilizadas:

{
  "php": {
    "8.2"
  }
}

---

# Como rodar:
<p>
Para o sistema rodar, é necessário instalar os aplicativos a seguir:
<p>
- Mysql Server
<p>
- Mysql Workbench
<p>
- Gitbash
<p>
- Github (Website)
<p>
- Visual Studio Code
<p>

Com a instalação dos aplicativos realizada, o próximo passo é clonar o projeto para o seu visual studio code da seguinte forma:

<p>
- Inicie o aplicativo VS CODE, aperta as teclas CTRL + J, clique na seta ao lado de um botão de + e selecione 'GITBASH'
<p>
E então execute no terminal GITBASH:

```
git clone https://github.com/Competidor16-Senacrs/Senac-Wedding.git .
```

<p>
Logo após clonar o repositório, entra na pasta e inicialize o projeto:

```
cd backend
composer require

cd routes 
php -S localhost:3000

```

--- 

## Configure o .env

O sistema da API apresenta um arquivo chamado `.env.example`, onde você deve colocar as credenciais do seu banco de dados.

```
DB_NAME='DBNOME'
DB_HOST='DBHOST'
DB_USER='DBUSUARIO'
DB_PASS='DBSENHA'
DB_PORT='DBPORTA'

CHAVE_SECRETA='CHAVESECRETA'

```

## Execute o sql:

```sql
-- MySQL Workbench Forward Engineering

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema db_casamento
-- -----------------------------------------------------

-- -----------------------------------------------------
-- Schema db_casamento
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `db_casamento` ;
USE `db_casamento` ;

-- -----------------------------------------------------
-- Table `db_casamento`.`mesa`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `db_casamento`.`mesa` (
  `id_mesa` INT(11) NOT NULL AUTO_INCREMENT,
  `numero` INT(11) NOT NULL,
  `capacidade` INT(11) NOT NULL,
  PRIMARY KEY (`id_mesa`))
ENGINE = InnoDB
AUTO_INCREMENT = 2;


-- -----------------------------------------------------
-- Table `db_casamento`.`convidado`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `db_casamento`.`convidado` (
  `id_convidado` INT(11) NOT NULL AUTO_INCREMENT,
  `nome` VARCHAR(45) NOT NULL,
  `email` VARCHAR(45) NOT NULL,
  `telefone` VARCHAR(45) NOT NULL,
  `categoria` VARCHAR(45) NOT NULL,
  `confirmacao` VARCHAR(45) NOT NULL DEFAULT 'pendente',
  `mesa_idmesa` INT(11) NOT NULL,
  PRIMARY KEY (`id_convidado`),
  UNIQUE INDEX `email_UNIQUE` (`email` ASC) VISIBLE,
  INDEX `fk_convidado_mesa_idx` (`mesa_idmesa` ASC) VISIBLE,
  CONSTRAINT `fk_convidado_mesa`
    FOREIGN KEY (`mesa_idmesa`)
    REFERENCES `db_casamento`.`mesa` (`id_mesa`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION)
ENGINE = InnoDB
AUTO_INCREMENT = 2;


-- -----------------------------------------------------
-- Table `db_casamento`.`usuario`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `db_casamento`.`usuario` (
  `id_usuario` INT(11) NOT NULL AUTO_INCREMENT,
  `nome` VARCHAR(45) NOT NULL,
  `email` VARCHAR(45) NOT NULL,
  `senha` VARCHAR(255) NOT NULL,
  `cargo` VARCHAR(45) NOT NULL,
  PRIMARY KEY (`id_usuario`),
  UNIQUE INDEX `email_UNIQUE` (`email` ASC) VISIBLE)
ENGINE = InnoDB
AUTO_INCREMENT = 6;


-- -----------------------------------------------------
-- Table `db_casamento`.`checkin`
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `db_casamento`.`checkin` (
  `id_checkin` INT(11) NOT NULL AUTO_INCREMENT,
  `usuario_idusuario` INT(11) NOT NULL,
  `convidado_idconvidado` INT(11) NOT NULL,
  `data_e_hora` TIMESTAMP NOT NULL,
  PRIMARY KEY (`id_checkin`),
  UNIQUE INDEX `checkincol_UNIQUE` (`convidado_idconvidado` ASC) VISIBLE,
  INDEX `fk_checkin_usuario_idx` (`usuario_idusuario` ASC) VISIBLE,
  CONSTRAINT `fk_checkin_convidado`
    FOREIGN KEY (`convidado_idconvidado`)
    REFERENCES `db_casamento`.`convidado` (`id_convidado`),
  CONSTRAINT `fk_checkin_usuario`
    FOREIGN KEY (`usuario_idusuario`)
    REFERENCES `db_casamento`.`usuario` (`id_usuario`))
ENGINE = InnoDB
AUTO_INCREMENT = 2;

set time_zone = '-03:00';

INSERT INTO db_casamento.usuario(nome, email, senha, cargo)
VALUES('Rodrigo Bastos', 'rodrigo.bastos@weddingpass.com.br', '$2a$12$2r2kkzgzbIoS3EvU.SdSaOlCxVurJKuqBp7AF./kmvr7.7j8xetZ2', 'admin'),
('Ami Nakao', 'ami.nakao@weddingpass.com.br', '$2a$12$2r2kkzgzbIoS3EvU.SdSaOlCxVurJKuqBp7AF./kmvr7.7j8xetZ2', 'admin'),
('Carla Pacheco', 'carlapacheco@cerimonias.com.br', '$2a$12$AYpTeFKABzFF.9aXIvzhcuHSC6nSXf.2TVOGnFcyaQ9LsiRbF37u6', 'cerimonialista');


SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;


```

--- 


# Rotas
<p>
Rota de usuários:
<p>
/usuario - Método: GET
<p>
/usuario - Método: POST
<p>
/usuario?email_usuario=emailusuario - Método: PUT
<p>
/usuario?email_usuario=emailusuario - Método: DELETE
<p>
/usuario/login - Método: POST
<p>
Exemplo de json:
<p>

```json
"nome": "Ricardo",
"email": "ricardo@gmail.com",
"senha": "5199999",
"cargo": "ceremonialista"


```

---

Rota de mesas:
<p>
/mesa - Método: GET
<p>
/mesa - Método: POST
<p>
/mesa?id_mesa=idmesa - Método: PUT
<p>

/mesa?id_mesa=idmesa - Método: DELETE
<p>

- Exemplo de json: 

<p>


```json
"numero": 1,
"capacidade": 10,
"ocupacao": 15

```

---

Rota de convidados:
<p>
/convidado - Método: GET
<p>
/convidado - Método: POST
<p>
/convidado?email_convidado=emailconvidado - Método: PUT
<p>
/convidado?email_convidado=emailconvidado - Método: DELETE
<p>
/convidado?id_convidado - Método: GET
<p>

- Exemplo de json: 

<p>


```json
"nome": "Ricardo",
"email": "ricardo@gmail.com",
"telefone": "5199999",
"categoria": "noivos",
"mesa_idmesa": 1

```

---

Rota de checkin:
<p>
/checkin - Método: GET
<p>
/checkin - Método: POST
<p>
/checkin/cancelar?id_checkin=idcheckin&id_convidado=idconvidado - Método: PUT
<p>

- Exemplo de json: 

<p>


```json
"convidado_idconvidado": 1

```



---

# Frontend:

# Bibliotecas utilizadas:

```
{
   "dependencies": {
    "axios": "^1.18.1",
    "bootstrap": "^5.3.8",
    "react": "^19.2.7",
    "react-bootstrap": "^2.10.10",
    "react-dom": "^19.2.7",
    "react-icons": "^5.6.0",
    "react-router": "^8.0.1",
    "react-toastify": "^11.1.0"
  }
}

```

---

# Como rodar:

Com o intuito de rodar o projeto do frontend é necessário primeiramente instalar as dependências
<p>

```
cd frontend
npm install


```

E para rodar o projeto:
<p>

```
cd frontend (se ainda não está na pasta)
npm run dev

```
<p>

E por fim digite 'O' dentro do terminal para iniciar abrir em uma tela do navegador 

## Configure o .env

* Crie o arquivo .env e digite:
<p>
REACT_API_URL="SUAAPI"