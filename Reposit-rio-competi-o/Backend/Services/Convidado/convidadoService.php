<?php


require_once __DIR__ . "/../../Connection/db.php";
require_once __DIR__ . "/../Mesa/mesaService.php";

class ConvidadoService
{
    protected $db;


    public function __construct()
    {
        $this->db = db();
    }

    public function buscarConvidadoPorEmail($email)
    {
        if (empty($email)) {
            throw new Exception('Dados inválidos', 400);
        }

        $buscar = $this->db->prepare('SELECT * FROM convidado WHERE email = :email');

        $buscar->execute([
            ':email' => $email
        ]);

        $convidado = $buscar->fetch();

        if (empty($convidado)) {
            return [
                'sucesso' => false,
                'mensagem' => 'Convidado não encontrado',
                'codigo' =>  404
            ];
        }

        return [
            'sucesso' => true,
            'dados' => $convidado
        ];
    }

    public function buscarConvidadoPorMesaId($idMesa)
    {
        if (empty($idMesa)) {
            throw new Exception('Dados inválidos', 400);
        }

        $buscar = $this->db->prepare('SELECT * FROM convidado WHERE mesa_idmesa = :mesa_idmesa');

        $buscar->execute([
            ':mesa_idmesa' => $idMesa
        ]);

        $convidado = $buscar->fetchAll();

        if (empty($convidado)) {
            return [
                'sucesso' => false,
                'mensagem' => 'Convidado não encontrado',
                'codigo' =>  404
            ];
        }

        return [
            'sucesso' => true,
            'dados' => $convidado
        ];
    }

    public function buscarConvidadoPorId($id)
    {
        if (empty($id)) {
            throw new Exception('Dados inválidos', 400);
        }

        $buscar = $this->db->prepare('SELECT * FROM convidado WHERE id_convidado = :id_convidado');

        $buscar->execute([
            ':id_convidado' => $id
        ]);

        $convidado = $buscar->fetch();

        if (empty($convidado)) {
            return [
                'sucesso' => false,
                'mensagem' => 'Convidado não encontrado',
                'codigo' =>  404
            ];
        }

        return [
            'sucesso' => true,
            'dados' => $convidado
        ];
    }


    public function listarConvidados()
    {
        $query = $this->db->query('SELECT 
        co.nome, 
        co.email, 
        co.telefone,
        co.categoria,
        co.confirmacao,
        co.mesa_idmesa,
        CONCAT(m.ocupacao, "/", m.capacidade) AS ocupacao_mesa
        FROM convidado co LEFT JOIN mesa m ON m.id_mesa = co.mesa_idmesa ORDER BY co.id_convidado DESC');

        $query->execute();

        $convidados = $query->fetchAll();

        return [
            'sucesso' => true,
            'dados' => $convidados
        ];
    }



    public function criarConvidado($convidadoDados)
    {
        try {

            $convidadoDados['telefone'] = preg_replace('/\D/', '', $convidadoDados['telefone']);

            $mesa = new MesaService();
            $mesaReferenciada = $mesa->buscarMesaPorId($convidadoDados['mesa_idmesa']);
            $convidadoReferenciador = $this->buscarConvidadoPorMesaId($convidadoDados['mesa_idmesa']);

            if ($convidadoReferenciador['sucesso'] === true) {
                if (count($convidadoReferenciador['dados']) >= $mesaReferenciada['dados']['capacidade']) {
                    throw new Exception('Mesa lotada', 409);
                }
            }



            $criar = $this->db->prepare('INSERT INTO convidado (nome, email, telefone, categoria, mesa_idmesa)
            VALUES(:nome, :email, :telefone, :categoria, :mesa_idmesa)');

            $criar->execute([
                ':nome' => $convidadoDados['nome'],
                ':email' => $convidadoDados['email'],
                ':telefone' => $convidadoDados['telefone'],
                ':categoria' => $convidadoDados['categoria'],
                ':mesa_idmesa' => $convidadoDados['mesa_idmesa']
            ]);

            $atualizaMesa = $this->db->prepare('UPDATE mesa SET ocupacao = :ocupacao WHERE id_mesa = :id_mesa');

            $atualizaMesa->execute([
                ':ocupacao' => $mesaReferenciada['dados']['ocupacao'] + 1,
                ':id_mesa' => $convidadoDados['mesa_idmesa']
            ]);


            return [
                'sucesso' => true,
                'mensagem' => 'Convidado criado com sucesso'
            ];
        } catch (PDOException $e) {
            if (str_contains($e->getMessage(), 'email')) {
                throw new Exception('Email já em uso', 409);
            }

            if (str_contains($e->getMessage(), '1452')) {
                throw new Exception('Mesa referenciada não encontrada', 409);
            }

            throw new Exception('Erro ao tentar criar convidado' . $e->getMessage(), 500);
        }
    }



    public function atualizarConvidado($convidadoDados, $email)
    {
        try {

            $convidadoDados['telefone'] = preg_replace('/\D/', '', $convidadoDados['telefone']);

            $convidado = $this->buscarConvidadoPorEmail($email);

            if ($convidado['sucesso'] === false) {
                throw new Exception($convidado['mensagem'], $convidado['codigo']);
            }

            $mesa = new MesaService();
            $mesaReferenciada = $mesa->buscarMesaPorId($convidadoDados['mesa_idmesa']);
            $convidadoReferenciador = $this->buscarConvidadoPorMesaId($convidadoDados['mesa_idmesa']);

            if ($convidadoReferenciador['sucesso'] === true) {
                if (count($convidadoReferenciador['dados']) >= $mesaReferenciada['dados']['capacidade'] && $convidadoDados['mesa_idmesa'] !== $convidado['dados']['mesa_idmesa']) {
                    throw new Exception('Mesa lotada', 409);
                }
            }

            $atualizar = $this->db->prepare('UPDATE convidado SET nome = :nome, email = :email, telefone = :telefone, categoria = :categoria, confirmacao = :confirmacao, mesa_idmesa = :mesa_idmesa WHERE email = :email_convidado');

            $atualizar->execute([
                ':nome' => $convidadoDados['nome'],
                ':email' => $convidadoDados['email'],
                ':telefone' => $convidadoDados['telefone'],
                ':categoria' => $convidadoDados['categoria'],
                ':confirmacao' => $convidadoDados['confirmacao'],
                ':mesa_idmesa' => $convidadoDados['mesa_idmesa'],
                ':email_convidado' => $email
            ]);

            if ($convidadoDados['mesa_idmesa'] !== $convidado['dados']['mesa_idmesa']) {
                $atualizaMesa = $this->db->prepare('UPDATE mesa SET ocupacao = :ocupacao WHERE id_mesa = :id_mesa');

                $atualizaMesa->execute([
                    ':ocupacao' => $mesaReferenciada['dados']['ocupacao'] === 0 ? 0 : $mesaReferenciada['dados']['ocupacao'] - 1,
                    ':id_mesa' => $convidadoDados['mesa_idmesa']
                ]);
            }

            if ($convidadoDados['mesa_idmesa'] !== $convidado['dados']['mesa_idmesa']) {
                $atualizaMesa = $this->db->prepare('UPDATE mesa SET ocupacao = :ocupacao WHERE id_mesa = :id_mesa');

                $atualizaMesa->execute([
                    ':ocupacao' => $mesaReferenciada['dados']['ocupacao'] + 1,
                    ':id_mesa' => $convidadoDados['mesa_idmesa']
                ]);
            }

            return [
                'sucesso' => true,
                'mensagem' => 'Convidado atualizado com sucesso'
            ];
        } catch (PDOException $e) {

            throw new Exception('Erro ao tentar atualizar convidado', 500);
        }
    }

    public function deletarConvidado($email)
    {
        try {
            $convidado = $this->buscarConvidadoPorEmail($email);

            if ($convidado['sucesso'] === false) {
                throw new Exception($convidado['mensagem'], $convidado['codigo']);
            }
            $mesa = new MesaService();
            $mesaReferenciada = $mesa->buscarMesaPorId($convidado['dados']['mesa_idmesa']);

            $deletar = $this->db->prepare('DELETE FROM convidado WHERE email = :email');

            $deletar->execute([
                ':email' => $email
            ]);


            $atualizaMesa = $this->db->prepare('UPDATE mesa SET ocupacao = :ocupacao WHERE id_mesa = :id_mesa');

            $atualizaMesa->execute([
                ':ocupacao' => $mesaReferenciada['dados']['ocupacao'] === 0 ? 0 : $mesaReferenciada['dados']['ocupacao'] - 1,
                ':id_mesa' => $convidado['dados']['mesa_idmesa']
            ]);


            return [
                'sucesso' => true,
                'mensagem' => 'Convidado deletado com sucesso'
            ];
        } catch (PDOException $e) {

            if (str_contains($e->getMessage(), 'parent row')) {
                throw new Exception('Não é possível deletar um convidado referenciado', 409);
            }
            throw new Exception('Erro ao tentar deletar convidado', 500);
        }
    }
}
