<?php

use Respect\Validation\Exceptions\NestedValidationException;
use Respect\Validation\Validator as v;

require_once __DIR__ . "/../../Services/Checkin/checkinService.php";
require_once __DIR__ . "/../../Middleware/middleware.php";

class CheckinController
{
    protected $checkinService;

    public function __construct()
    {
        $this->checkinService = new CheckinService();
    }

    public function validarDados($dados)
    {
        try {


            $esquema = v::key('convidado_idconvidado', v::intVal()->notEmpty());




            $esquema->assert($dados);
        } catch (NestedValidationException $e) {
            $mensagemPersonalizada = [
                'convidado_idconvidado' => 'Referência de convidado inválida, apenas números',

            ];
            $mensagemOriginal = $e->getMessages();
            $mensagemTraduzida = [];

            foreach ($mensagemOriginal as $campo => $mensagem) {
                $mensagemTraduzida[$campo] = $mensagemPersonalizada[$campo] ?? $mensagem;
            }

            http_response_code(400);
            echo json_encode([
                'sucesso' => false,
                'mensagem' => 'Erro de validação',
                'erros' => $mensagemTraduzida
            ]);
            exit;
        }
    }

    public function apenasAdmin()
    {
        $jwt = Middleware::validarMiddleware();

        if ($jwt->dados->cargo_usuario !== 'admin') {
            http_response_code(403);
            echo json_encode([
                'sucesso' => false,
                'mensagem' => 'Usuário sem permissão'
            ]);
            exit;
        }
    }



    public function listarCheckins()
    {
        Middleware::validarMiddleware();
        http_response_code(200);
        echo json_encode($this->checkinService->listarCheckins());
        exit;
    }

    public function confirmarCheckin()
    {
        try {
            $jwt = Middleware::validarMiddleware();

            $dados = json_decode(file_get_contents('php://input'), true);
            $this->validarDados($dados);
            http_response_code(201);

            echo json_encode($this->checkinService->confirmarCheckin($dados, $jwt));
            exit;
        } catch (Exception $e) {
            http_response_code($e->getCode());
            echo json_encode([
                'sucesso' => false,
                'mensagem' => $e->getMessage()
            ]);
            exit;
        }
    }


    public function cancelarCheckin()
    {
        try {
            // Apenas admin pode reverter/cancelar checkin
            $this->apenasAdmin();

            $idConvidado = $_GET['id_convidado'];
            $idCheckin = $_GET['id_checkin'];

            http_response_code(200);

            echo json_encode($this->checkinService->cancelarCheckin($idCheckin, $idConvidado));
            exit;
        } catch (Exception $e) {
            http_response_code($e->getCode());
            echo json_encode([
                'sucesso' => false,
                'mensagem' => $e->getMessage()
            ]);
            exit;
        }
    }
}
