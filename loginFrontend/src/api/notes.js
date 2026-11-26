import api from "./AxiosConfig";

class notesService{
    static getNotes = async () =>{
        const res = await api.get(`/api/notes/`)
        return res.data
    }
    static createNote = async (title, content) =>{
        try{
            await api.post(`/api/notes/`, {
                title, 
                content
            })
        }catch(err){
            throw err
        }
    }
}

export default notesService