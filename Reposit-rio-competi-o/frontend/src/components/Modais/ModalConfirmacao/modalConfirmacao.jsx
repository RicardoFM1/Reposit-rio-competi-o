import { useEffect, useState } from "react"
import { Button, Form, Modal, Stack } from "react-bootstrap"
import style from "./modalConfirmacao.module.css"
import { toast } from "react-toastify"

const ModalConfirmacao = ({show, handleClose, handleDeletar}) => {



     (show)
    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>TEM CERTEZA?</Modal.Title>
            </Modal.Header>


            <Modal.Body>
                <p className="text-danger">Tem certeza que quer deletar este registro?</p>

            </Modal.Body>
            <Modal.Footer>

                <Stack className="d-flex flex-row justify-content-end" gap={3}>
                    <Button type="button" className={style.btnCancelar} onClick={handleClose}>Cancelar</Button>

                    <Button className={style.btnSubmit} type="button" onClick={handleDeletar}>Deletar</Button>
                </Stack>
            </Modal.Footer>

        </Modal>
    )


}

export default ModalConfirmacao