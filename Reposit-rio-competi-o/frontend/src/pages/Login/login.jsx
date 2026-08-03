import { useState } from "react"
import style from "./login.module.css"
import imagemCasamento from "../../assets/imagemCasamento.png"
import logoCasamento from "../../assets/logoCasamento.png"
import { Button, Form, InputGroup, Stack } from "react-bootstrap"
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import Api from "../../service/api"
import { toast } from "react-toastify"
import { useNavigate } from "react-router"

const Login = () => {
    const [formData, setFormData] = useState({
        email: "", senha: ""
    })
    const [mostrarSenha, setMostrarSenha] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target

        if (!name) console.log('Sem nome no input')

        setFormData((prev) => ({ ...prev, [name]: value }))
    }
    const navigate = useNavigate()
    const handleSubmit = async (e) => {
        try {
            e.preventDefault()
            const res = await Api.post('/usuario/login', formData);

            if (res.status === 200) {
                toast.success("Usuário logado com sucesso")
                localStorage.clear();
                localStorage.setItem('token', res.data.token)
                navigate('/')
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
    return (
        <div className={style.divLogin}>

            <div className={style.divFoto}>
                <img className={style.imagem} src={imagemCasamento} alt="imagem casamento" />
            </div>

            <div className={style.divForm}>
                <img src={logoCasamento} alt="Logo casamento" className={style.logo} />
                <h1>Senac Wedding</h1>
                <hr className="w-75" />
                <Form onSubmit={handleSubmit} className="w-75">
                    <Stack gap={4}>
                        <Form.Group>
                            <Form.Label>Email</Form.Label>
                            <InputGroup>
                                <InputGroup.Text><MdEmail /></InputGroup.Text>
                                <Form.Control
                                    value={formData.email}
                                    type="email"
                                    onChange={handleChange}
                                    placeholder="Seu melhor email"
                                    name="email"
                                    required

                                />
                            </InputGroup>


                        </Form.Group>
                        <Form.Group>
                            <Form.Label>Senha</Form.Label>
                            <InputGroup>
                                <InputGroup.Text><RiLockPasswordFill /></InputGroup.Text>
                                <Form.Control
                                    value={formData.senha}
                                    type={mostrarSenha ? 'text' : 'password'}
                                    onChange={handleChange}
                                    placeholder="Sua melhor senha"
                                    name="senha"
                                    required
                                />

                                <Button className="bg-transparent border" onClick={() => setMostrarSenha(!mostrarSenha)}>{mostrarSenha ? <FaEye color="black" /> : <FaEyeSlash color="black" />}</Button>
                            </InputGroup>


                        </Form.Group>
                        <Button type="submit" className={style.btnSubmit}>Login</Button>
                    </Stack>
                </Form>
            </div>

        </div>
    )
}

export default Login