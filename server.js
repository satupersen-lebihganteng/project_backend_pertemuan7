import express from "express";
import {
    ambilData, 
    buatData, 
    perbaruiData, 
    hapusData,
    login
} from "./controller.js";

const app = express();
const PORT = 5000;

app.use(express.json());

// Endpoint CRUD
app.get("/data", ambilData);
app.post("/data", buatData);
app.put("/data/:id", perbaruiData);
app.delete("/data/:id", hapusData);

// Endpoint Login
app.post("/login", login);

app.listen(PORT, () => {
    console.log(`Server berjalan di PORT : ${PORT}`)
});
