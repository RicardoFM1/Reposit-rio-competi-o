<?php

use Dotenv\Dotenv;

require_once __DIR__ . "/../vendor/autoload.php";
require_once __DIR__ . "/../Controllers/Usuario/usuarioController.php";
require_once __DIR__ . "/../Controllers/Mesa/mesaController.php";
require_once __DIR__ . "/../Controllers/Convidado/convidadoController.php";
require_once __DIR__ . "/../Controllers/Checkin/checkinController.php";
require_once __DIR__ . "/../Controllers/Dashboard/dashboardController.php";
require_once __DIR__ . "/../Middleware/middleware.php";

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Headers: Authorization, Content-Type');
header('Access-Control-Allow-Methods: OPTIONS, GET, POST, PUT, DELETE');

$dotenv = Dotenv::createImmutable(__DIR__ . "/../");
$dotenv->load();

$rota = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$metodo = $_SERVER['REQUEST_METHOD'];

if ($metodo === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once __DIR__ . "/usuario.php";
require_once __DIR__ . "/mesa.php";
require_once __DIR__ . "/convidado.php";
require_once __DIR__ . "/checkin.php";
require_once __DIR__ . "/dashboard.php";

if ($rota === '/retrieve') {
    if ($metodo === 'GET') {
        http_response_code(200);
        echo json_encode(Middleware::validarMiddleware());
        exit;
    }
}

http_response_code(404);
echo json_encode([
    'sucesso' => false,
    'mensagem' => 'Rota não encontrada'
]);
exit;
