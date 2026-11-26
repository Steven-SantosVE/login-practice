import {useState, useEffect} from "react"
import notesService from "../../api/notes"

export default function CreateModal({visible, closeModal}){
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    if (!visible) return null;

    return(
        <div className={`fixed inset-0 z-50 ${visible ? "block" : "hidden"}`}>
            <div onClick={() => {closeModal()}} className="absolute inset-0 bg-black/40 backdrop-blur-sm z-10"></div>

            <div className="relative flex justify-center items-center h-full">
                <div onClick={(e) => e.stopPropagation()} className="h-150 w-100 bg-white p-10 rounded-xl text-2xl z-20">
                    <h1 className="border-b-2">Create Note</h1>
                    <form onSubmit={()=> {notesService.createNote(title, content)}} className="flex flex-col gap-4 items-center">
                        <textarea onChange={(e)=> {setTitle(e.target.value)}} value={title} className="w-full h-10 border-2 resize-none rounded-2xl mt-5 overflow-hidden p-2 text-[20px]" placeholder="Title"></textarea>
                        <textarea onChange={(e)=> {setContent(e.target.value)}} value={content} className="w-full h-30 border-2 resize-none rounded-2xl overflow-hidden p-2 text-[20px]" placeholder="Note content"></textarea>
                        <button type="submit" className="py-5 px-6 border-2 rounded-4xl w-50 hover:cursor-pointer">Submit</button>
                    </form>
                </div>
            </div>
        </div>
    )
}
