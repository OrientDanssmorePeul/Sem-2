import NoteCard from "./NoteCard";
import { useState, useEffect } from "react";
import {FormControl, InputLabel, Select, MenuItem, Container, Typography, Box} from "@mui/material"



function Home() {
    const [notes, setNotes] = useState([
        {
            id: 1,
            title: "Which theme should we pick?",
            category: "Ideas",
            content: "",
            date: "Jul 20, 2025 6:58 PM",
        },
        {
            id: 2,
            title: "Project Making Week",
            category: "Personal",
            content: "",
            date: "Jul 20, 2025 6:58 PM",
        },
        {
            id: 3,
            title: "Assignment Sheets",
            category: "Work",
            content: "",
            date: "Jul 20, 2025 6:58 PM",
        },
    ]);

    // localStorage.clear()

    const [categories, setCategories] = useState(["Ideas", "Personal", "Work"]);

    const [sortingOption, setSortingOption] = useState(["Date", "Title"]);

    const [sort, setSort] = useState("none")

    const [filter, setFilter] = useState("all")

    if (localStorage.getItem("notes") === null) {
        localStorage.setItem("notes", JSON.stringify(notes));
    }
    if (localStorage.getItem("categories") === null) {
        localStorage.setItem("categories", JSON.stringify(categories));
    }

    // Get notes from localStorage.
    useEffect(() => {
        setNotes(JSON.parse(localStorage.getItem("notes")));
        setCategories(JSON.parse(localStorage.getItem("categories")));
    }, []);

    const filterNote = filter === "all" ? notes : notes.filter((note) => note.category === filter)

    let sortedNotes = filterNote

    if(sort === 'Date'){
        sortedNotes = filterNote.sort((a, b) => b.date - a.date)
    }else if(sort === "Title"){
        sortedNotes = filterNote.sort((a, b) => a.title.localeCompare(b.title))
    }

    const handleDelete = (noteId) => {
        const updatedNotes = notes.filter((note) => note.id !== noteId);
        setNotes(updatedNotes);
        localStorage.setItem("notes", JSON.stringify(updatedNotes));
    };

    return (
        <>
        <Container className="mt-4">
            <Box className="d-flex justify-content-between flex-row">
                <Typography variant="h3">Notes({notes.length})</Typography>
                <Box className="d-flex gap-3" sx={{width: 400}}>
                    <FormControl fullWidth >
                        <InputLabel id="demo-simple-select-label">Category</InputLabel>
                        <Select labelId="demo-simple-select-label" id="demo-simple-select" value={filter} label="Category" onChange={(event) => setFilter(event.target.value)}>
                            <MenuItem value={"all"}>All Categories</MenuItem>
                            {categories.map((category, key) => (
                                <MenuItem key={key} value={category}>
                                    {category}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                    <FormControl fullWidth>
                        <InputLabel id="demo-simple-select-label">Sort By</InputLabel>
                        <Select labelId="demo-simple-select-label" id="demo-simple-select" value={sort} label="Sort" onChange={(event) => setSort(event.target.value)}>
                            <MenuItem value={sort}>Sort By</MenuItem>
                            {sortingOption.map((option, key) => (
                                <MenuItem key={key} value={option}>
                                    {option}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>                  
                </Box>
            </Box>
            <Box className=" gap-3 d-flex flex-wrap mt-4">
                {sortedNotes.map((note, key) => (
                    <NoteCard key={key} noteId={note.id} noteTitle={note.title} noteCategory={note.category} noteDate={note.date} noteContent={note.content} onDelete={handleDelete}/>
                ))}
            </Box>       
        </Container>
 
        </>

    );
}

export default Home;
