import { useEffect,useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API } from "../services/api";
import "./GuestForm.css"

export default function GuestForm(){
    const navigate = useNavigate()
    const {id} = useParams()

    const [form, setForm] = useState({
        idevento: 1,
        nome: "casamento tematico",
        date_time: "0000-00-00 00:00:00",
        cidade: "porto alegre",
        bairro: "pinheiro",
        rua:"joao de oliveira",
        numero: 220
    })

    useEffect(()=>{
        if (id){
            loadGuest()
        }
    }, [id])

    async function loadGuest(){
        const res = await API.guest.get(`/guests/${id}`)
        setForm(res.data)
    }

    async function handleSubmit(){
        if (!validade()) return
        try{
            if (id){
                await API.guest.put(`/guests/${id}`, form)
            }else{
                await API.guest.post("/guests", form)
            }
            navigate("/guests")
        }catch(err){
            const msg = err.response?.data?.error
            if (msg === "cpf já cadastrado"){
                alert("esse cpf já está cadastrado")
                return
            }
            alert(msg || "erro ao salvar convidado")
        }
    }
    return (
        <div>
            <label>nome:</label>
            <input value={form.nome} 
            onChange={(e)=>setForm({ ...form, nome: e.target.value})}
            />
            <label>cidade:</label>
            <input 
            value={form.cidade}
            onChange={(e)=>setForm({ ...form, cidade: e.target.value})}
            />
            <label>bairro:</label>
            <input
            value={form.bairro}
            onChange={(e)=>setForm({ ...form, bairro: e.target.value})}
            />
            <label>data/hora:</label>
            <input
            value={form.date_time}
            onChange={(e)=>setForm({ ...form, date_time: e.target.value})}
            />
            <label>rua:</label>
            <input
            value={form.rua}
            onChange={(e)=>setForm({ ...form, rua: e.target.value})}
            />
            <label>numero:</label>
            <input
            value={form.numero}
            onChange={(e)=>setForm({ ...form, numero: e.target.value})}
            />
            <button onClick={handleSubmit}>
                {id ? "atualizar":"criar"}
            </button>
        </div>
    )
}