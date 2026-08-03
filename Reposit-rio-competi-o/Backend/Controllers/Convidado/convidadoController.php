<?php

use Respect\Validation\Exceptions\NestedValidationException;
use Respect\Validation\Validator as v;

require_once __DIR__ . "/../../Services/Convidado/convidadoService.php";
require_once __DIR__ . "/../../Middleware/middleware.php";

class ConvidadoController
{
    protected $convidadoService;

    public function __construct()
    {
        $this->convidadoService = new ConvidadoService();
    }

    public function validarDados($dados)
    {
        try {
            $categoriasPermitidas = ['noivos', 'familia', 'amigos', 'equipe'];

            $esquema = v::key('nome', v::stringVal()->notEmpty()->length(1, 45))
                ->key('email', v::email())
                ->key('telefone', v::phone())
                ->key('mesa_idmesa', v::intVal()->notEmpty())
                ->key('categoria', v::in($categoriasPermitidas));

            $esquema->assert($dados);
        } catch (NestedValidationException $e) {
            $mensagemPersonalizada = [
                'nome' => 'Nome inválido, mínimo 1 caractere e máximo 45',
                'email' => 'Email inválido',
                'categoria' => 'Categoria fora do escopo: noivos, familia, amigos e equipe apenas',
                'telefone' => 'Telefone inválido',
                'mesa_idmesa' => 'Referência de mesa inválida'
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

   

    public function buscarConvidadoPorId()
    {
        try {
            http_response_code(200);
            $id = $_GET['id_convidado'];
            echo json_encode($this->convidadoService->buscarConvidadoPorId($id));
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

    public function listarConvidados()
    {
    
        http_response_code(200);
        echo json_encode($this->convidadoService->listarConvidados());
        exit;
    }

    public function criarConvidado()
    {
        try {
          
            $dados = json_decode(file_get_contents('php://input'), true);
            $this->validarDados($dados);
            http_response_code(201);

            echo json_encode($this->convidadoService->criarConvidado($dados));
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


    public function atualizarConvidado()
    {
        try {
          
            $dados = json_decode(file_get_contents('php://input'), true);
            $email = $_GET['email_convidado'];
            http_response_code(200);

            echo json_encode($this->convidadoService->atualizarConvidado($dados, $email));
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

    public function deletarConvidado()
    {
        try {


        $email = $_GET['email_convidado'];
            http_response_code(200);

            echo json_encode($this->convidadoService->deletarConvidado($email));
            exit;
        } catch (Exception $e) {
            http_response_code($e->getCode());
            echo json_encode($e->getMessage());
            exit;
        }
    }
}
