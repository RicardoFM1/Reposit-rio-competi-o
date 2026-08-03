import { useEffect, useState } from "react"
import Header from "../../components/Header/header"
import Dashboard from "../../components/Dashboard/dashboard"
import Convidados from "../../components/Convidados/convidados"
import Checkins from "../../components/Checkin/checkin"
import Checkin from "../../components/Checkin/checkin"
import Api from "../../service/api"


const Home = () => {
    const [telaAtiva, setTelaAtiva] = useState('dashboard')
    const [retrieve, setRetrieve] = useState([])
    const [admin, setAdmin] = useState(false)

    const buscarRetrieve = async () => {
        try {
            const res = await Api.get('/retrieve')

            if (res.status === 200) {
                if (res.data.dados.cargo_usuario === 'admin') {
                    setAdmin(true)
                    setTelaAtiva('dashboard')

                } else {
                    setAdmin(false)
                    setTelaAtiva('checkins')
                }
            }
        } catch (err) {

        }
    }

    useEffect(() => {
        buscarRetrieve()
        if (admin) {
            setTelaAtiva('dashboard')
        }
        else {
            setTelaAtiva('checkins')
        }
    }, [])
    return (
        <>
            <Header telaAtiva={telaAtiva} setTelaAtiva={setTelaAtiva} />
            <main>


                {telaAtiva === 'dashboard' && <Dashboard />}

                {telaAtiva === 'convidados' && <Convidados />}

                {telaAtiva === 'checkins' && <Checkin admin={admin} />}

            </main>
        </>
    )
}

export default Home