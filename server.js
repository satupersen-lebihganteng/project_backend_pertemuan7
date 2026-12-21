import express from "express";
import {
    getAllData, 
    createData, 
    updateData, 
    deleteData
} from "./controller.js";

const app = express();
const PORT = 5000;

app.use(express.json());

// Endpoint CRUD
app.get("/data", getAllData);
app.post("/data", createData);
app.put("/data/:id", updateData);
app.delete("/data/:id", deleteData);

// Endpoint Login
app.post("/login", login);

app.listen(PORT, () => {
    console.log(`Server berjalan di PORT : ${PORT}`)
});
