import { Container, Spinner, Table } from "react-bootstrap"
import style from "./tabela.module.css"
import { useEffect, useState } from "react"
// spinner!!
const Tabela = ({ rows, columns, keyField }) => {

    const [loading, setLoading] = useState(true)

    useEffect(() => {
        setTimeout(() => {
            setLoading(false)
        }, 1000);
    })

    const temDados = rows && rows.length > 0
    return (
        <Container fluid>
            <Table responsive className={style.tabela} hover>
                <thead>
                    <tr>
                        {columns.map(column => (
                            <th className={style.tabelaHeader} key={column.accessor}>{column.header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>

                    {temDados ? (
                        loading ? (
                            <Spinner animation="border" role="status">
                                <span className="visually-hidden">Carregando...</span>
                            </Spinner>
                        ) : (

                            rows.map(row => (
                                <tr key={row[keyField]}>
                                    {columns.map(column => (
                                        <td key={column.acessor}>{column.render ? column.render(row) : row[column.accessor]}</td>
                                    ))}
                                </tr>
                            )
                            ))
                    ) : (
                        <td colSpan={columns.length} className="text-muted text-center">Sem dados</td>
                    )}
                </tbody>
            </Table>
        </Container>
    )
}

export default Tabela