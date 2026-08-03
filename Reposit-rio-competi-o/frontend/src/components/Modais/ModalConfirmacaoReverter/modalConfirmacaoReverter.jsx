import { useEffect, useState } from "react"
import { Button, Form, Modal, Stack } from "react-bootstrap"
import style from "./modalConfirmacaoReverter.module.css"
import { toast } from "react-toastify"

const ModalConfirmacaoReverter = ({ show, handleClose, handleReverter, reverterCheckin }) => {



    (show)
    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>TEM CERTEZA?</Modal.Title>
            </Modal.Header>


            <Modal.Body>
                <p className="text-danger">Tem certeza que quer reverter este check-in?</p>

            </Modal.Body>
            <Modal.Footer>

                <Stack className="d-flex flex-row justify-content-end" gap={3}>
                    <Button type="button" className={style.btnCancelar} onClick={handleClose}>Cancelar</Button>

                    

                        <Button className={style.btnSubmit} type="button" onClick={handleReverter}>Reverter</Button>
                 
                </Stack>
            </Modal.Footer>

        </Modal>
    )


}

export default ModalConfirmacaoReverter