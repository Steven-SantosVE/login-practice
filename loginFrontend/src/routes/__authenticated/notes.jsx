import { createFileRoute, redirect, Outlet, useNavigate } from '@tanstack/react-router';
import notesService from "../../api/notes"
import {useState, useEffect} from "react";
import CreateModal from "../../components/layout/createModal"

export const Route = createFileRoute('/__authenticated/notes')({
  component: RouteComponent,
})

function RouteComponent() {
    const navigate = useNavigate();
    const [note, setNote] = useState([]);
    const [modal, setModal] = useState(false);

    const fetchData = async () =>{
        try{
            const data = await notesService.getNotes();
            setNote(data);
        }catch(err){
            console.error(err)
        }
    }

    const setModalvisible = () =>{
        setModal(true)
    }

    useEffect(() =>{
        fetchData()
    }, [])

    return (
        <div>
            <CreateModal visible={modal} closeModal={() => setModal(false)}></CreateModal>
            <div className="flex flex-col w-full h-full items-center justify-center">
                <div className="flex gap-4 mt-[20%] mb-3">
                    <button onClick={() => navigate({to: "/"})} className="w-35 px-5 py-3 rounded-3xl bg-white transition-all ease-in duration-75 hover:bg-red-700 hover:text-white hover:cursor-pointer">GO BACK</button>
                    <button onClick={() => setModalvisible()} className="w-35 px-5 py-3 rounded-3xl bg-white transition-all ease-in duration-75 hover:bg-green-600 hover:text-white hover:cursor-pointer">Create</button>
                </div>
                <div className="grid grid-cols-1 gap-2 w-[80vw] h-[50vh] bg-white rounded-2xl overflow-scroll overflow-x-hidden">
                    {note.map(notes =>(
                        <div key={notes.id} id={notes.id} className="flex flex-col border-2 w-[80%] h-40 m-3 overflow-clip">
                            <div className="border-b-2 p-2 text-2xl">
                                {notes.title}
                            </div>
                            <div className="p-2">
                                {notes.content}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
