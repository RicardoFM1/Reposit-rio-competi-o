import { useEffect, useState } from "react"
import { Button, Form, Modal, Stack } from "react-bootstrap"
import style from "./convidadoModal.module.css"
import { toast } from "react-toastify"
import ModalConfirmacaoReverter from "../ModalConfirmacaoReverter/modalConfirmacaoReverter"

const ConvidadoModal = ({ dados, show, handleClose, submit }) => {
    const [formData, setFormData] = useState({
        nome: "", email: "", telefone: "", categoria: "", confirmacao: "", mesa_idmesa: ""
    })
    const [editando, setEditando] = useState(false)
    const [revertendo, setRevertendo] = useState(false)
    useEffect(() => {
        if (dados) {
            setEditando(true)
            setFormData(dados)

        } else {
            setEditando(false)
            setFormData({
                nome: "", email: "", telefone: "", categoria: "", confirmacao: "", mesa_idmesa: ""
            })
        }
    }, [dados, show])


    useEffect(() => {
        
    }, [formData.confirmacao])

    const handleSubmit = (e) => {
        e.preventDefault()
        if(formData.confirmacao === 'cancelado'){
            setRevertendo(true)
        }
        submit(formData)
    }

    const handleChange = (e) => {
        const { name, value } = e.target

        if (!name) console.log('Sem nome no input')

            if(name === 'confirmacao' && value === 'cancelado'){
                setRevertendo(true)
            }

        setFormData((prev) => ({ ...prev, [name]: value }))
    }
    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>{editando ? 'Gerenciar convidado' : 'Registrar novo'}</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>

                <Modal.Body>
                    <Stack gap={4}>
                        <Form.Group>
                            <Form.Label>Nome</Form.Label>
                            <Form.Control
                                value={formData.nome}
                                name="nome"
                                required={!editando}
                                placeholder="Nome do convidado"
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <Form.Group>
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                value={formData.email}
                                name="email"
                                type="email"
                                required={!editando}
                                placeholder="Email do convidado"
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <Form.Group>
                            <Form.Label>Telefone</Form.Label>
                            <Form.Control
                                value={formData.telefone}
                                name="telefone"
                                required={!editando}
                                placeholder="Telefone do convidado"
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <Form.Group>
                            <Form.Label>Categoria</Form.Label>
                            <Form.Select
                                value={formData.categoria}
                                name="categoria"
                                required={!editando}
                                placeholder="Categoria do convidado"
                                onChange={handleChange}
                            >
                                <option value="">Selecione uma opção</option>
                                <option value="noivos">Noivos</option>
                                <option value="familia">Familia</option>
                                <option value="amigos">Amigos</option>
                                <option value="equipe">Equipe</option>

                            </Form.Select>
                        </Form.Group>
                        {editando ? (

                            <Form.Group>
                                <Form.Label>Confirmação</Form.Label>
                                <Form.Select
                                    value={formData.confirmacao}
                                    name="confirmacao"
                                    required={!editando}
                                    placeholder="Confirmacao do convidado"
                                    onChange={handleChange}
                                >
                                    <option value="">Selecione uma opção</option>
                                    <option value="confirmado">Confirmado</option>
                                    <option value="pendente">Pendente</option>
                                    <option value="cancelado">Cancelado</option>
                                </Form.Select>
                            </Form.Group>
                        ) : ("")}

                        <Form.Group>
                            <Form.Label>Nº da mesa</Form.Label>
                            <Form.Control
                                value={formData.mesa_idmesa}
                                name="mesa_idmesa"
                                required={!editando}
                                placeholder="Mesa do convidado"
                                onChange={handleChange}
                                type="number"
                            />
                        </Form.Group>

                    </Stack>
                </Modal.Body>
                <Modal.Footer>

                    <Stack className="d-flex flex-row justify-content-end" gap={3}>
                        <Button type="button" className={style.btnCancelar} onClick={handleClose}>Cancelar</Button>

                        <Button className={style.btnSubmit} type="submit">{editando ? 'Salvar alterações' : 'Registrar'}</Button>
                    </Stack>
                </Modal.Footer>
            </Form>
            <ModalConfirmacaoReverter show={revertendo} handleClose={() => setRevertendo(false)} reverterCheckin={true}/>
        </Modal>
    )
}

export default ConvidadoModal