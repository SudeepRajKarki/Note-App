import Note from "../Models/Note.js";

export async function getallnotes(req,res) {

    try {
        const notes = await Note.find();
        res.status(200).json(notes);

        
    } catch (error) {
        console.log("Error fetching the data",error);
        res.status(500).json({message:"Internal server error"});
        
    }
    
}

export async function createnotes(req,res) {
    try {
        const {title ,Comment} = req.body;
        const newnote= new Note({title , Comment});
        await newnote.save();
        res.status(200).json({message:"Note created successfuly"})

        
    } catch (error) {
        console.log("failed to run createnote",error);
        res.status(500).json({message:"error" });
        
    }
}

export async function updatenote(req,res){
    try {
        const {title,Comment} = req.body;
        const updatednote = await Note.findByIdAndUpdate(req.params.id,{title,Comment},{new:true});
        res.status(200).json({message:"note updated successfully" });

        
    } catch (error) {
        console.log("failed to update",error);
        res.status(500).json({message:"internal server error"});
        
    }
}
export async function deletenote(req,res){
    try {
        await Note.findByIdAndDelete(req.params.id);
        res.status(200).json({message:"note deleted successfully"});
        
    } catch (error) {
        console.log("failed to delete",error);
        res.status(500).json({message:"internal server error"});
        
    }
}
export async function getnotebyid(req,res){
    try {
        const onenote = await Note.findById(req.params.id);
        res.status(200).json(onenote);
        
    } catch (error) {
        console.log("unable to fetch data!!");
        res.status(500).json({message:"unable to response the data "});
        
    }
}