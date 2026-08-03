import { Button, Card, Container } from "react-bootstrap"
import style from "./dashboard.module.css"
import { useEffect, useState } from "react"
import Api from "../../service/api"
import Tabela from "../Tabela/tabela"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"
import { useNavigate } from "react-router"

const Dashboard = () => {
    const [dashboard, setDashboard] = useState([])
    const [retrieve, setRetrieve] = useState([])
    const [admin, setAdmin] = useState(false)

    const buscarRetrieve = async () => {
        try {
            const res = await Api.get('/retrieve')

            if (res.status === 200) {
                if (res.data.dados.cargo_usuario === 'admin') {
                    setAdmin(true)
                } else {
                    setAdmin(false)
                }
            }
        } catch (err) {

        }
    }

    const buscarDashboard = async () => {
        try {
            const res = await Api.get('/dashboard')

            if (res.status === 200) {
                setDashboard(res.data.dados)
            }
        } catch (err) {

        }
    }




    useEffect(() => {
        buscarDashboard()
        buscarRetrieve()


    }, [])

    const [convidados, setConvidados] = useState([])

    const exportarPdf = () => {
        const doc = new jsPDF({ unit: 'pt', format: 'a4' })
        const margin = 40
        let y = 40

        doc.setFontSize(18)
        doc.text('Dashboard de convidados', margin, y)

        doc.setFontSize(11)
        y += 25
        doc.text(`Total de convidados: ${dashboard.total ?? 0}`, margin, y)
        y += 18
        doc.text(`Confirmados: ${dashboard.confirmados ?? 0}`, margin, y)
        y += 18
        doc.text(`Pendentes: ${dashboard.pendentes ?? 0}`, margin, y)
        y += 18
        doc.text(`Cancelados: ${dashboard.cancelados ?? 0}`, margin, y)

        const headers = columns.map(column => column.header)
        const rows = convidados.map(item => [
            item.nome || '',
            item.email || '',
            item.telefone || '',
            item.categoria || '',
            item.confirmacao || '',
            item.mesa_idmesa || ''
        ])

        autoTable(doc, {
            head: [headers],
            body: rows,
            startY: y + 20,
            styles: { fontSize: 10, cellPadding: 4 },
            headStyles: { fillColor: '#C26C3A', textColor: '#ffffff' },
            theme: 'grid',
            margin: { left: margin, right: margin }
        })

        doc.save('dashboard.pdf')
    }


    const buscarConvidados = async () => {
        try {
            const res = await Api.get('/convidado')

            if (res.status === 200) {
                (res.data)
                setConvidados(res.data.dados)

            }
        } catch (err) {
            (err)
        }
    }


    useEffect(() => {
        buscarConvidados()
    }, [])

    const columns = [
        { header: "Nome", accessor: 'nome' },
        { header: 'Email', accessor: 'email' },
        { header: 'Telefone', accessor: 'telefone' },
        { header: 'Categoria', accessor: 'categoria' },
        { header: 'Confirmação', accessor: 'confirmacao' },
        { header: 'Nº da mesa', accessor: 'mesa_idmesa' }


    ]
    return (
        <>
            <div className="m-5">

                <h1>Dashboard</h1>
                <h4 className="text-muted">Gerencie os dados gerais do sistema</h4>
                <Button onClick={exportarPdf} className={style.btnExportar}>Exportar para pdf</Button>
            </div>




<Container fluid id="dashboard-pdf">

            <div className={style.divCards}>
                <Card className={style.card}>
                    <Card.Header className={style.cardHeader}>Total de convidados</Card.Header>
                    <Card.Body className={style.cardBody}>{dashboard.total}</Card.Body>
                </Card>
                <Card className={style.card}>
                    <Card.Header className={style.cardHeader}>Confirmados</Card.Header>
                    <Card.Body className={style.cardBody}>{dashboard.confirmados}</Card.Body>

                </Card >
                <Card className={style.card}>
                    <Card.Header className={style.cardHeader}>Pendentes</Card.Header>
                    <Card.Body className={style.cardBody}>{dashboard.pendentes}</Card.Body>

                </Card>
                <Card className={style.card}>
                    <Card.Header className={style.cardHeader}>Cancelados</Card.Header>
                    <Card.Body className={style.cardBody}>{dashboard.cancelados}</Card.Body>

                </Card>

            </div>
            <div className="mt-5">
                <Tabela rows={convidados} columns={columns} keyField={'id_convidado'} />
            </div>
</Container>
        </>
    )
}

export default Dashboard