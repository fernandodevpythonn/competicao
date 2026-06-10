import { useEffect, useState } from "react"
import { API } from "../services/api"
import "./Guests.css"
// npm install xlsx file-saver
import * as XLSX from "xlsx"
import { saveAs } from "file-saver"


export default function Guests(){

    const [guests,setGuests] = useState([])
    const [loading, setLoading] = useState(true)
    const token = localStorage.getItem("token")
    // const [search, setSearch] = useState("")
    // const [userProfile, setUserProfile] = useState(null)
    // const [statusFilter, setStatusFilter] = useState("all")

    useEffect(()=>{
        if (!token){
            window.location.replace("/")
            return
        }
        async function loadGuests(){
            try{
                const res = await API.guest.get("/guests",{
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                })

                setGuests(res.data)
            } catch (err){
                console.log("erro:", err.response?.data)
                window.location.replace("/")
            }finally {
                setLoading(false)
            }
        }
        loadGuests()
    },[])


    function logout(){
        localStorage.removeItem("token")
        window.location.replace("/")
    }
function exportToExcel(){
    const dashboard = [
        {
            Total: totalGuests,
            Confirmados: confirmedGuests,
            Pendentes: pendingGuests
        }
    ]

    const convidados = [...guests]
      .sort((a,b)=>
        `${a.nome}`
           .trim()
           .localeCompare(
            `${b.nome}`.trim(),
            "pt_BR",
            {sensitivity: "base"}
           )
      )
      .map(g => ({
        Nome: g.nome,
        email: g.email,
        perfil: g.perfil
      }))

      const workbook = XLSX.utils.book_new()

      const wsConvidados = XLSX.utils.json_to_sheet(convidados)
      const wsDashboard = XLSX.utils.json_to_sheet(dashboard)
      
      XLSX.utils.book_append_sheet(
        workbook,
        wsConvidados,
        "convidados"
      )

      XLSX.utils.book_append_sheet(
        workbook,
        wsDashboard,
        "dashboard"
      )

      const excelBuffer = XLSX.write(workbook, {
        booktype: "xlsx",
        type: "array"
      })

      const file = new Blob(
        [excelBuffer],
        {
            type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        }
      )

      const today = new Date()
        .toLocaleDateString("pt_BR")
        .replace(/\//g, "-")
       saveAs(
        file,
        `senac tech-${today}.xlsx`
       )
} 

    return (
        <div className="guests-container">
            <h1 className="guests-title">Lista de convidados</h1>

        <div className="admin-actions">
          <button
           className="export-button"
           onClick={exportToExcel}
          >
          exportar relatorio
         </button>
        </div>

            <title>sistema de convidados</title>
            {loading && <p className="guests-loading">carregando...</p>}
            {!loading && guests.length === 0 && (
                <p className="guests-empty">nenhum convidado encontrado</p>
            )}
            <div className="guests-list">
                {guests.map((g)=>(
                    <div key={g.idconvidado} className="guest-card">
                      <div className="guest-name">Nome: {g.nome}</div>
                      <p className="guest-text">id: {g.idconvidado}</p>
                      <p className="guest-text">email: {g.email}</p>
                      <p className="guest-text">Perfil: {g.perfil}</p>
                    </div>
                ))}
            </div>
            <div className="logout-container">
              <button className="logout-button" onClick={logout}>
                Sair
              </button>
            </div>
        </div>
    )
}