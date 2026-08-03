<?php
$rota = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$metodo = $_SERVER['REQUEST_METHOD'];
if ($rota === '/convidado') {
    $controller = new ConvidadoController();

    if ($metodo === 'GET' && empty($_GET['id_convidado'])) {
        $controller->listarConvidados();
    }
    if ($metodo === 'GET' && !empty($_GET['id_convidado'])) {
        $controller->buscarConvidadoPorId();
    }
    if ($metodo === 'POST') {
        $controller->criarConvidado();
    }
    if ($metodo === 'PUT') {
        $controller->atualizarConvidado();
    }
    if ($metodo === 'DELETE') {
        $controller->deletarConvidado();
    }
}
