import { Button, Dropdown, Navbar } from "react-bootstrap";
import logoCasamento from "../../assets/logoCasamento.png"
import style from "./header.module.css"
import { useNavigate } from "react-router";
import { IoIosMenu } from "react-icons/io";
import Api from "../../service/api";
import { useEffect, useState } from "react";


const Header = ({ telaAtiva, setTelaAtiva }) => {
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

    useEffect(() => {
        buscarRetrieve()
    }, [])
    const navigate = useNavigate()
    const handleSair = () => {
        localStorage.clear()
        navigate('/login')
    }
    return (
        <Navbar className={style.navbar}>
            <Navbar.Brand className="d-flex flex-row">

                <img src={logoCasamento} alt="Logo casamento" className={style.logo} />
                <h1 className="mt-1 mb-0">Senac Wedding</h1>
            </Navbar.Brand>

            <div className={style.divCentro}>
               

                    <Button onClick={() => setTelaAtiva('dashboard')}>Dashboard</Button>
               
               
                    <Button onClick={() => setTelaAtiva('convidados')}>Convidados</Button>
      
                <Button onClick={() => setTelaAtiva('checkins')}>Check-in</Button>

            </div>

            <div className={style.divFinal}>
                <Button className={style.btnSair} onClick={handleSair}>Sair</Button>
            </div>

            <Dropdown drop="start" className=" d-block d-xl-none">
                <Dropdown.Toggle className="bg-transparent border text-black me-3">
                    <IoIosMenu />
                </Dropdown.Toggle>
                <Dropdown.Menu >
                    <Dropdown.Item><Button className="bg-transparent border text-black" onClick={() => setTelaAtiva('dashboard')}>Dashboard</Button></Dropdown.Item>
                    <Dropdown.Item><Button className="bg-transparent border text-black" onClick={() => setTelaAtiva('convidados')}>Convidados</Button></Dropdown.Item>
                    <Dropdown.Item><Button className="bg-transparent border text-black" onClick={() => setTelaAtiva('checkins')}>Check-in</Button></Dropdown.Item>
                    <Dropdown.Item><Button className="bg-transparent border text-danger" onClick={handleSair}>Sair</Button></Dropdown.Item>

                </Dropdown.Menu>
            </Dropdown>
        </Navbar>
    )
}

export default Header;