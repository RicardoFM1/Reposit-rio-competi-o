import { useEffect, useState } from "react"
import Api from "../../service/api"
import { Button, Form, InputGroup } from "react-bootstrap"
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import Tabela from "../Tabela/tabela";
import style from "./checkin.module.css"
import { toast } from "react-toastify";
import { FaCheck } from "react-icons/fa";
import { FaRedoAlt } from "react-icons/fa";
import ModalConfirmacaoReverter from "../Modais/ModalConfirmacaoReverter/modalConfirmacaoReverter";
import { CiSearch } from "react-icons/ci";



const Checkin = ({ admin }) => {

    const [checkins, setCheckins] = useState([])
    const [checkinsFiltrados, setCheckinsFiltrados] = useState([])
    const [search, setSearch] = useState("")
    const [checkinSelecionado, setCheckinSelecionado] = useState([])
    const [show, setShow] = useState(false)
    const [showReverter, setShowReverter] = useState(false)
    const [sortOption, setSortOption] = useState('')


    const buscarCheckins = async () => {
        try {
            const res = await Api.get('/checkin')

            if (res.status === 200) {
                (res.data)
                setCheckins(res.data.dados)
                setCheckinsFiltrados(res.data.dados)
            }
        } catch (err) {
            (err)
        }
    }

    useEffect(() => {

            setCheckinsFiltrados(
                checkins.filter(c => (c.convidado.nome + "" + c.id_convidado + "" + c.convidado.confirmacao).toLowerCase().includes(search?.toLowerCase()))
            )
    }, [search])

    useEffect(() => {
        buscarCheckins()
    }, [])



    const handleConfirmar = async (row) => {
        try {

            const res = await Api.post('/checkin', { convidado_idconvidado: row.id_convidado });

            if (res.status === 201) {
                toast.success(res.data.mensagem || 'Checkin confirmado com sucesso')
                handleClose()

            }
        } catch (err) {
            const erros = err.response.data?.erros

            if (erros) {
                Object.values(erros).forEach((msg) => {
                    toast.error(msg)
                })
            }
            else {
                toast.error(err.response.data?.mensagem)
            }
        }
    }

    const handleReverter = (row) => {
        setShowReverter(true)
        setCheckinSelecionado(row)

    }

    const handleNovo = () => {
        setShow(true)
        setCheckinSelecionado(null)
    }

    const handleClose = () => {
        setShow(false)
        setShowReverter(false)
        setCheckinSelecionado(null)
        buscarCheckins()
    }



    const reverter = async () => {
        try {

            const res = await Api.put(`/checkin/cancelar?id_convidado=${checkinSelecionado.id_convidado}&id_checkin=${checkinSelecionado.id_checkin}`)

            if (res.status === 200) {
                toast.success('Checkin revertido com sucesso')
                handleClose()
            }

        } catch (err) {
            const erros = err.response.data?.erros

            if (erros) {
                Object.values(erros).forEach((msg) => {
                    toast.error(msg)
                })
            }
            else {
                toast.error(err.response.data?.mensagem)
            }
        }
    }

    const getDisplayedRows = () => {
        const rows = [...checkinsFiltrados]

        if (!sortOption) return rows

        switch (sortOption) {
            case 'nome_asc':
                return rows.sort((a, b) => (a.convidado?.nome || '').localeCompare(b.convidado?.nome || ''))
            case 'nome_desc':
                return rows.sort((a, b) => (b.convidado?.nome || '').localeCompare(a.convidado?.nome || ''))
            case 'status_asc':
                return rows.sort((a, b) => (a.convidado?.confirmacao || '').localeCompare(b.convidado?.confirmacao || ''))
            case 'status_desc':
                return rows.sort((a, b) => (b.convidado?.confirmacao || '').localeCompare(a.convidado?.confirmacao || ''))
            case 'mesa_asc':
                return rows.sort((a, b) => (String(a.mesa?.numero || '')).localeCompare(String(b.mesa?.numero || '')))
            case 'mesa_desc':
                return rows.sort((a, b) => (String(b.mesa?.numero || '')).localeCompare(String(a.mesa?.numero || '')))
            default:
                return rows
        }
    }

    const columns = [
        { header: "Nº", accessor: 'id_convidado' },

        { header: 'Usuário', accessor: 'usuario', render: (row) => (row?.usuario ? row.usuario?.nome : "-") },
        { header: 'Convidado', accessor: 'convidado', render: (row) => (row?.convidado ? row.convidado?.nome : "-") },
        { header: "Data e hora", accessor: 'data_e_hora' },

        { header: 'Confirmação', accessor: 'convidado.confirmacao', render: (row) => (row?.convidado ? row.convidado.confirmacao : "") },

        {
            header: 'Ações (Confirmar/Reverter)', accessor: 'acoes', render: (row) => (
                <div className="d-flex gap-3">
                    <Button variant="success" onClick={() => handleConfirmar(row)}><FaCheck size={20} /></Button>
                    {admin && (
                        <Button variant="danger" onClick={() => handleReverter(row)}><FaRedoAlt size={20} />
                        </Button>
                    )}
                </div>
            )
        },

    ]
    return (
        <>
            <div className="d-flex flex-column flex-xl-row align-items-center justify-content-between ">

                <div className="m-5">

                    <h1>Listagem de convidados</h1>
                    <h4 className="text-muted">Confirme o checkin dos convidados</h4>


                </div>

                <div className="me-4 d-flex gap-4">
                    <Form.Group>
                        <InputGroup>
                            <InputGroup.Text><CiSearch /></InputGroup.Text>
                            <Form.Control
                                placeholder="Busque um convidado"
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </InputGroup>
                    </Form.Group>

                    <Form.Group>
                        <Form.Select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
                            <option value="">Ordenar</option>
                            <option value="nome_asc">Nome A → Z</option>
                            <option value="nome_desc">Nome Z → A</option>
                            <option value="status_asc">Status A → Z</option>
                            <option value="status_desc">Status Z → A</option>
                            <option value="mesa_asc">Mesa ↑</option>
                            <option value="mesa_desc">Mesa ↓</option>
                        </Form.Select>
                    </Form.Group>

                </div>
            </div>
            <div className={style.tableWrapper}>
                <Tabela rows={getDisplayedRows()} columns={columns} keyField={'id_convidado'} />
            </div>
            <ModalConfirmacaoReverter show={showReverter} handleClose={handleClose} handleReverter={reverter} />

        </>
    )
}

export default Checkin