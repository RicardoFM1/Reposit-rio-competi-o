<?php


class DashboardController
{
    public function listarDashboard()
    {
        $convidadosService = new ConvidadoService();
        $convidados = $convidadosService->listarConvidados();

        $convidadosConfirmados = null;
        $convidadosPendentes = null;
        $convidadosCancelados = null;

        foreach ($convidados['dados'] as $convidado) {
            if ($convidado['confirmacao'] === 'confirmado') {
                $convidadosConfirmados++;
            }

            if ($convidado['confirmacao'] === 'pendente') {
                $convidadosPendentes++;
            }

            if ($convidado['confirmacao'] === 'cancelado') {
                $convidadosCancelados++;
            }
        }

        return [
            'sucesso' => true,
            'dados' => [
                'confirmados' => $convidadosConfirmados ?? 0,
                'pendentes' => $convidadosPendentes ?? 0,
                'cancelados' => $convidadosCancelados ?? 0,
                'total' => count($convidados['dados']) ?? 0
            ]
        ];
    }
}
