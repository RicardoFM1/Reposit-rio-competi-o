import { useEffect, useState } from "react"
import Api from "../../service/api"
import { Button, Form, InputGroup, Stack } from "react-bootstrap"
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import Tabela from "../Tabela/tabela";
import style from "./convidados.module.css"
import ConvidadoModal from "../Modais/Convidados/convidadoModal";
import { toast } from "react-toastify";
import ModalConfirmacao from "../Modais/ModalConfirmacao/modalConfirmacao";
import { CiSearch } from "react-icons/ci";


const Convidados = () => {

    const [convidados, setConvidados] = useState([])
    const [convidadosFiltrados, setConvidadosFiltrados] = useState([])
    const [search, setSearch] = useState("")
    const [convidadoSelecionado, setConvidadoSelecionado] = useState([])
    const [show, setShow] = useState(false)
    const [showDeletar, setShowDeletar] = useState(false)


    const buscarConvidados = async () => {
        try {
            const res = await Api.get('/convidado')

            if (res.status === 200) {
                (res.data)
                setConvidados(res.data.dados)
                setConvidadosFiltrados(res.data.dados)
            }
        } catch (err) {
            (err)
        }
    }

    useEffect(() => {

        setConvidadosFiltrados(
            convidados.filter(c => (c.nome + "" + c.email + "" + c.telefone + "" + c.categoria + "" + c.confirmacao + "" + c.mesa_idmesa).toLowerCase().includes(search?.toLowerCase()))
        )
    }, [search])

    useEffect(() => {
        buscarConvidados()
    }, [])

    // colocar x/y da mesa

    const handleEdit = (row) => {
        setShow(true)
        setConvidadoSelecionado(row)

    }

    const handleDelete = (row) => {
        setShowDeletar(true)
        setConvidadoSelecionado(row)
            ("deletar")
    }

    const handleNovo = () => {
        setShow(true)
        setConvidadoSelecionado(null)
    }

    const handleClose = () => {
        setShow(false)
        setShowDeletar(false)
        setConvidadoSelecionado(null)
        buscarConvidados()
    }

    const handleSubmit = async (dados) => {
        try {
            if (convidadoSelecionado) {
                const res = await Api.put(`/convidado?email_convidado=${convidadoSelecionado.email}`, dados);

                if (res.status === 200) {
                    toast.success(res.data.mensagem || 'Convidado atualizado com sucesso')
                    handleClose()

                }
            }
            else {

                const res = await Api.post('/convidado', dados);

                if (res.status === 201) {
                    toast.success(res.data.mensagem || 'Convidado registrado com sucesso')
                    handleClose()

                }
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

    const handleDeletar = async () => {
        try {
            if (convidadoSelecionado) {
                const res = await Api.delete(`/convidado?email_convidado=${convidadoSelecionado.email}`);

                if (res.status === 200) {
                    toast.success(res.data.mensagem || 'Convidado deletado com sucesso')
                    handleClose()

                }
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

    const columns = [
        { header: "Nome", accessor: 'nome' },
        { header: 'Email', accessor: 'email' },
        { header: 'Telefone', accessor: 'telefone' },
        { header: 'Categoria', accessor: 'categoria' },
        { header: 'Confirmação', accessor: 'confirmacao' },
        { header: 'Nº da mesa', accessor: 'mesa_idmesa' },
        { header: 'Ocupação', accessor: 'ocupacao_mesa' },

        {
            header: 'Ações (Editar/Excluir)', accessor: 'acoes', render: (row) => (
                <div className="d-flex gap-3">
                    <Button variant="warning" onClick={() => handleEdit(row)}><CiEdit size={20} /></Button>
                    <Button variant="danger" onClick={() => handleDelete(row)}><MdDelete size={20} />
                    </Button>
                </div>
            )
        },

    ]
    return (
        <>
            <div className="d-flex align-items-center justify-content-between">

                <div className="m-5">

                    <h1>Convidados</h1>
                    <h4 className="text-muted">Gerencie os convidados</h4>
                    <Button onClick={handleNovo} className={style.btnRegistrar}>Adicionar novo registro</Button>


                </div>

                <div className="me-4 d-flex gap-4">
                    <Form>
                        <Stack>
                            <Form.Group>


                                <InputGroup>
                                    <InputGroup.Text><CiSearch />
                                    </InputGroup.Text>
                                    <Form.Control
                                        placeholder="Busque um convidado"
                                        onChange={(e) => setSearch(e.target.value)}
                                    />
                                </InputGroup>
                            </Form.Group>
                        </Stack>
                    </Form>

                </div>
            </div >
            <Tabela rows={convidadosFiltrados} columns={columns} keyField={'id_convidado'} />
            <ConvidadoModal dados={convidadoSelecionado} handleClose={handleClose} show={show} submit={handleSubmit} />
            <ModalConfirmacao show={showDeletar} handleClose={handleClose} handleDeletar={handleDeletar} />
        </>
    )
}

export default Convidados