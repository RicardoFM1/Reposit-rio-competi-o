<?php

date_default_timezone_set('America/Sao_Paulo');
require_once __DIR__ . "/../../Connection/db.php";
require_once __DIR__ . "/../Convidado/convidadoService.php";
require_once __DIR__ . "/../Mesa/mesaService.php";

class CheckinService
{
    protected $db;


    public function __construct()
    {
        $this->db = db();
    }

    public function buscarCheckinPorId($idCheckin)
    {
        if (empty($idCheckin)) {
            throw new Exception('Dados inválidos', 400);
        }

        $buscar = $this->db->prepare('SELECT * FROM checkin WHERE id_checkin = :id_checkin');

        $buscar->execute([
            ':id_checkin' => $idCheckin
        ]);

        $checkin = $buscar->fetch();

        if (empty($checkin)) {
            return [
                'sucesso' => false,
                'mensagem' => 'Checkin não encontrado e/ou não realizado',
                'codigo' => 404
            ];
        }

        return [
            'sucesso' => true,
            'dados' => $checkin
        ];
    }


    public function listarCheckins()
    {
        $query = $this->db->query('SELECT c.data_e_hora, c.id_checkin, 
        co.id_convidado,
        co.nome as nome_convidado, co.email as email_convidado, co.confirmacao as confirmacao_convidado, co.mesa_idmesa as mesa_idmesa,
        m.numero as mesa_numero,
        u.nome as nome_usuario, u.email as email_usuario
        FROM convidado co LEFT JOIN checkin c ON c.convidado_idconvidado = co.id_convidado LEFT JOIN usuario u ON c.usuario_idusuario = u.id_usuario LEFT JOIN mesa m ON m.id_mesa = co.mesa_idmesa WHERE co.confirmacao IN ("pendente", "confirmado") ORDER BY co.id_convidado');

        $query->execute();
        $resultado = [];

        while ($row = $query->fetch()) {
            $dataFormatada = null;

            if (!empty($row['data_e_hora'])) {
                try {
                    $data = new DateTime($row['data_e_hora']);
                    $dataFormatada = $data->format('d-m-Y H:i:s');
                } catch (Exception) {
                    $dataFormatada = $row['data_e_hora'];
                }
            }

            $resultado[] = [
                'id_checkin' => $row['id_checkin'],
                'id_convidado' => $row['id_convidado'],
                'data_e_hora' => $dataFormatada,
                'usuario' => [
                    'nome' => $row['nome_usuario'],
                    'email' => $row['email_usuario']
                ],
                'convidado' => [
                    'nome' => $row['nome_convidado'],
                    'email' => $row['email_convidado'],
                    'confirmacao' => $row['confirmacao_convidado']
                ],
                'mesa' => [
                    'id' => $row['mesa_idmesa'] ?? null,
                    'numero' => $row['mesa_numero'] ?? null
                ]
            ];
        }

        return [
            'sucesso' => true,
            'dados' => $resultado
        ];
    }



    public function confirmarCheckin($checkinDados, $jwt)
    {
        try {

            $dataFormatada = date('Y-m-d H:i:s');


            $convidadoService = new ConvidadoService();
            $convidado = $convidadoService->buscarConvidadoPorId($checkinDados['convidado_idconvidado']);

            if ($convidado['sucesso'] === false) {
                throw new Exception($convidado['mensagem'], $convidado['codigo']);
            }

            $mesa = new MesaService();
            $mesaReferenciada = $mesa->buscarMesaPorId($convidado['dados']['mesa_idmesa']);

            if ($convidado['sucesso'] === true) {
                if ($mesaReferenciada['dados']['ocupacao'] >= $mesaReferenciada['dados']['capacidade']) {
                    throw new Exception('Mesa lotada', 409);
                }
            }


            $criar = $this->db->prepare('INSERT INTO checkin (usuario_idusuario, convidado_idconvidado, data_e_hora)
            VALUES(:usuario_idusuario, :convidado_idconvidado, :data_e_hora)');

            $criar->execute([
                ':usuario_idusuario' => $jwt->dados->id_usuario,
                ':convidado_idconvidado' => $checkinDados['convidado_idconvidado'],
                ':data_e_hora' => $dataFormatada
            ]);


            $atualizarConvidado = $this->db->prepare('UPDATE convidado SET confirmacao = "confirmado" WHERE id_convidado = :id_convidado');

            $atualizarConvidado->execute([
                ':id_convidado' => $checkinDados['convidado_idconvidado']
            ]);

            return [
                'sucesso' => true,
                'mensagem' => 'Checkin criado com sucesso'
            ];
        } catch (PDOException $e) {
            if (str_contains($e->getMessage(), '1452')) {
                throw new Exception('Usuário e/ou convidado referenciado não encontrado', 404);
            }

            if (str_contains($e->getMessage(), '1062')) {
                throw new Exception('Check-in já realizado', 409);
            }

            throw new Exception('Erro ao tentar confirmar checkin', 500);
        }
    }



    public function cancelarCheckin($idCheckin, $idConvidado)
    {
        try {


            $checkin = $this->buscarCheckinPorId($idCheckin);

            if ($checkin['sucesso'] === false) {
                throw new Exception($checkin['mensagem'], $checkin['codigo']);
            }

            $convidadoService = new ConvidadoService();
            $convidado = $convidadoService->buscarConvidadoPorId($idConvidado);


            if ($convidado['sucesso'] === false) {
                throw new Exception($convidado['mensagem'], $convidado['codigo']);
            }



            $atualizar = $this->db->prepare('UPDATE convidado SET confirmacao = "pendente" WHERE id_convidado = :id_convidado');

            $atualizar->execute([
                ':id_convidado' => $idConvidado
            ]);

            $atualizarCheckin = $this->db->prepare('DELETE FROM checkin WHERE id_checkin = :id_checkin');

            $atualizarCheckin->execute([
                ':id_checkin' => $idCheckin
            ]);

            return [
                'sucesso' => true,
                'mensagem' => 'Check-in revertido com sucesso'
            ];
        } catch (PDOException $e) {


            throw new Exception('Erro ao tentar reverter check-in' . $e->getMessage(), 500);
        }
    }
}
