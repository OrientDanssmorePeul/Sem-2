import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { TextField, FormControl, InputLabel, Select, MenuItem, Typography, Container, Box, Card } from "@mui/material";
import Editor from "react-simple-wysiwyg";

const AddNote = ({}) => {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [category, setCategory] = useState("");

    const [categoryChoices, setCategoryChoices] = useState([]);
    const [existingNotes, setExistingNotes] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        if (localStorage.getItem("categories") !== null) {
            setCategoryChoices(JSON.parse(localStorage.getItem("categories")));
        }
        if (localStorage.getItem("notes") !== null) {
            setExistingNotes(JSON.parse(localStorage.getItem("notes")));
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const newNote = {
            id: existingNotes.length + 1,
            title: title,
            content: content,
            category: category,
            date: new Date(),
        };
        const newNotes = [...existingNotes, newNote];
        setExistingNotes([...existingNotes, newNote]);
        localStorage.setItem("notes", JSON.stringify(newNotes));
        //Possible Solution
        // 1. Get the item again from localStorage and replace existingNotes.
        // 2. Refresh the page programmatically.
        // 3.
        console.log(localStorage.getItem("notes"));
        navigate("/");
    };

    return (
        <>
        <Container>
            <Typography variant="h4" className="my-4">Add New Note</Typography>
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
                    <button type="submit" className="btn btn-primary mx-4 mb-4">
                            ADD NOTE
                    </button>
                </form>                  
            </Card>
             
        </Container>
 
        
        </>

    );
};

export default AddNote;
