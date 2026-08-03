<?php
$rota = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$metodo = $_SERVER['REQUEST_METHOD'];
if ($rota === '/dashboard') {
    $controller = new DashboardController();
    if ($metodo === 'GET') {
        http_response_code(200);
        echo json_encode($controller->listarDashboard());
        exit;
    }
}
