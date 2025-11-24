import { useNavigate } from "react-router";
import { useEffect } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { Chip } from "@mui/material";

const NoteCard = ({ noteId, noteTitle, noteCategory, noteDate, noteContent, onDelete }) => {
    const navigate = useNavigate();

    const navigateToEdit = () => {
        navigate(`/edit-note/${noteId}`);
    };

    const handleDeleteClick = () => {
        onDelete(noteId);
    };
    const card = (
        <>
            <CardContent>
                <Typography variant="h5">{noteTitle}</Typography>
                <Typography variant="p">
                    <Chip label={noteCategory} />
                </Typography>
                <Typography variant="body2" gutterBottom sx={{ color: "text.secondary" }}>
                    {noteDate}
                </Typography>
            </CardContent>
            <CardActions>
                <Button size="small" onClick={navigateToEdit}>
                    <EditIcon />
                    EDIT
                </Button>
                <Button className="text-danger" size="small" onClick={handleDeleteClick}>
                    <DeleteIcon />
                    DELETE
                </Button>
            </CardActions>
        </>
    );
    return (
        <>
            <Box className="col-6 col-md-5 col-lg-3" sx={{width :"fit-content" }}>
                <Card sx={{boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.1)'}} variant="outlined">{card}</Card>
            </Box>    
        </>
    );
};

export default NoteCard;
