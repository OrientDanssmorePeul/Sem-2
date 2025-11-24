import { useState, useEffect } from "react";
import { Button, Card, Container, FormControl, TextField, Typography, Box } from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [newCategory, setNewCategory] = useState("");
    
    useEffect(() => {
        setCategories(JSON.parse(localStorage.getItem("categories")));
    }, []);

    const handleAdd = () => {
        const trimmed = newCategory.trim();
        if (!trimmed || categories.includes(trimmed)) return;
        const updated = [...categories, trimmed];
        setCategories(updated);
        localStorage.setItem("categories", JSON.stringify(updated));
        setNewCategory("");
    };

    const handleDelete = (cat) => {
        const updated = categories.filter((c) => c !== cat);
        setCategories(updated);
        localStorage.setItem("categories", JSON.stringify(updated));
    };

    return (
        <>
        <Container className="mt-4">
            <Typography variant="h4">Manage Categories</Typography>
            <Card className="p-4">
                <Typography variant="h6">Add New Category</Typography>
                <FormControl fullWidth className="d-flex flex-row gap-3">
                    <TextField style={{flexGrow: 1}} id="outlined-basic" label="Category Name" variant="outlined" value={newCategory} onChange={(event) => setNewCategory(event.target.value)} />
                    <Button className="text-light" sx={{ backgroundColor: '#1976d2' }} variant="contanied" onClick={handleAdd}>ADD</Button>
                </FormControl>                    
            </Card>
            <Card className="p-4 mt-3">
                <Typography variant="h6">Existing Categories ({categories.length})</Typography>
                {categories.map((cat, i) => (
                    <Box key={i} className="d-flex justify-content-between align-items-center border-bottom py-2">
                        <span>{cat}</span>
                        <Box className="d-flex">
                            <Button variant="container" style={{padding: "0px", width: "40px"}}><EditIcon className="text-secondary"/></Button>
                            <Button variant="container" style={{padding: "0px"}} onClick={() => handleDelete(cat)}><DeleteIcon className="text-secondary" /></Button>
                        </Box>
                    </Box>
                ))}  
            </Card>

          
        </Container>
    
        
        </>

    );
};
export default Categories;
