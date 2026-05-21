import { useState } from "react";
import { API } from "../services/api";
import "./Checkin.css"
export default function Checkin(){
    const [search, setSearch] = useState("")
    const [guests, setGuests] = useState([])
    const [loading, setLoading] = useState(false)

    async function handleSearch(){
        if (!search) return
        setLoading(true)
        try{
            const res = await API.guest.get(
                `/guests?search=${search}`
            )
            setGuests(res.data)
        } catch (err){
            console.log(err.response?.data)
            alert(
                err.response?.data?.error || "erro ao buscar convidados"
            )
        }finally{
            setLoading(false)
        }
    }

    async function handleCheckin(idconvidado){
        try{
            await API.checkin.post("/checkin",{
                idconvidado,
                idusuario:1
            })

            setGuests(prev =>
                prev.filter(
                    g => g.idconvidado !== idconvidado
                )
            )
            alert("checkin realizado com sucesso")
        } catch (err){
            alert(
                err.response?.data?.erros || "erro no checkin"
            )
        }
    }
    return (
        <div className="checkin-container">
          <h1>Checkin de convidados</h1>
          <div className="checkin-search">
            <input 
            placeholder="buscar por nome"
            value={search}
            onChange={(e)=> setSearch(e.target.value)}
            onKeyDown={(e)=>
                e.key === "enter" && handleSearch()
            }
            />
            <button onClick={handleSearch}>
              Buscar
            </button>
          </div>
          {loading && <p>Buscando convidados</p>}
          <div className="checkin-list">
            {guests.map((g)=>(
                <div
                    key={g.idconvidado}
                    className="checkin-card"
                >
                  <div>
                    <strong>
                        {g.nome} {g.perfil}
                    </strong>
                    <button
                     onClick={()=>{
                        handleCheckin(g.idconvidado)
                     }}
                    >
                    fazer checkin
                    </button>
                  </div>
                </div>
            ))}
          </div>
        </div>
    )
}