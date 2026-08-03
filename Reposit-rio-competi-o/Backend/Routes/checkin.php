<?php
$rota = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$metodo = $_SERVER['REQUEST_METHOD'];
if ($rota === '/checkin') {
    $controller = new CheckinController();

    if ($metodo === 'GET') {
        $controller->listarCheckins();
    }
    if ($metodo === 'POST') {
        $controller->confirmarCheckin();
    }
}

if ($rota === '/checkin/cancelar') {
    $controller = new CheckinController();

    if ($metodo === 'PUT') {
        $controller->cancelarCheckin();
    }
}
