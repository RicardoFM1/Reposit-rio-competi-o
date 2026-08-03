<?php
$rota = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$metodo = $_SERVER['REQUEST_METHOD'];
if ($rota === '/usuario') {
    $controller = new UsuarioController();

    if ($metodo === 'GET') {
        $controller->listarUsuario();
    }
    if ($metodo === 'POST') {
        $controller->criarUsuario();
    }
    if ($metodo === 'PUT') {
        $controller->atualizarUsuario();
    }
    if ($metodo === 'DELETE') {
        $controller->deletarUsuario();
    }
}

if ($rota === '/usuario/login') {
    $controller = new UsuarioController();

    if ($metodo === 'POST') {
        $controller->fazerLogin();
    }
}
