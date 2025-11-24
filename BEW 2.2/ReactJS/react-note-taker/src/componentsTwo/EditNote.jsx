import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { TextField, FormControl, InputLabel, Select, MenuItem, Typography, Box, Container, Card } from "@mui/material";
import Editor from "react-simple-wysiwyg";

const EditNote = ({}) => {
    const { id } = useParams()

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("");

    const [categoryChoices, setCategoryChoices] = useState([]);
    const [existingNotes, setExistingNotes] = useState([])

    const navigate = useNavigate()

    useEffect(() => {
        if (localStorage.getItem("categories") !== null) {
            setCategoryChoices(JSON.parse(localStorage.getItem("categories")));
        }
        if (localStorage.getItem("notes") !== null) {
            setExistingNotes(JSON.parse(localStorage.getItem('notes')))
        }
    }, []);

    useEffect(() => {
        if(existingNotes.length === 0){
            return
        }
        const note = existingNotes.find((note) => note.id == id)
        console.log(note)
        setTitle(note.title)
        setCategory(note.category)
        setContent(note.content)
        console.log(existingNotes)
    }, [existingNotes])


    const handleSubmit = (e) => {
        e.preventDefault();
        // Step 0: Create a new note
        const newNote = {
            id: id,
            title: title,
            content: content,
            category: category,
            date: new Date()
        }
        // Step 1: Find the index of the existing note we are trying to edit/replace
        const noteIndex = existingNotes.findIndex((note) => note.id == id)
        console.log(noteIndex)

        // Step 2: Make a copy of the existing note in a local block array.
        const newNotes = existingNotes

        // Step 3: Replace the existing note inside the array with the edited version
        newNotes[noteIndex] = newNote

        // Step 4: Save the new edited notes list.
        localStorage.setItem('notes', JSON.stringify(newNotes))

        console.log(localStorage.getItem('notes'))
        navigate("/")
    };

    return (
        <>
            <Container>
                <Typography variant="h4" className="my-4">Edit Note</Typography>
                <Card>
                    <form onSubmit={handleSubmit}>
                        <Box className="m-4">
                            <FormControl fullWidth>
                                <TextField id="outlined-basic" label="Title" variant="outlined" value={title} onChange={(event) => setTitle(event.target.value)} />
                            </FormControl>
                            <FormControl fullWidth className="mt-3">
                                <InputLabel id="demo-simple-select-label">Category</InputLabel>
                                <Select labelId="demo-simple-select-label" id="demo-simple-select" value={category} label="Category" onChange={(event) => setCategory(event.target.value)}>
                                    {categoryChoices.map((category, key) => (
                                        <MenuItem key={key} value={category}>
                                            {category}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>                    
                        </Box>
                        <Box className="m-4">
                            <Editor  placeholder="Enter note content" value={content} onChange={(e) => setContent(e.target.value)} containerProps={{ style: { height: "300px" } }} />
                        </Box>
                        <button type="submit" className="btn btn-primary ms-4 mb-4">
                                SAVE CHANGES
                        </button>
                    </form>                     
                </Card>
                
            </Container>
        </>
    );
};

export default EditNote;
