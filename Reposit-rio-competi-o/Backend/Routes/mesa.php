<?php
$rota = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$metodo = $_SERVER['REQUEST_METHOD'];
if ($rota === '/mesa') {
    $controller = new MesaController();

    if ($metodo === 'GET') {
        $controller->listarMesas();
    }
    if ($metodo === 'POST') {
        $controller->criarMesa();
    }
    if ($metodo === 'PUT') {
        $controller->atualizarMesa();
    }
    if ($metodo === 'DELETE') {
        $controller->deletarMesa();
    }
}
