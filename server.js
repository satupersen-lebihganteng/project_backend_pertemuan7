import express from "express";
import {
    ambilData, 
    buatData, 
    perbaruiData, 
    hapusData
} from "./controller.js";

const app = express();
const PORT = 5000;

app.use(express.json());

// Endpoint CRUD
app.get("/data", ambilDataData);
app.post("/data", buatDataData);
app.put("/data/:id", perbaruiDataData);
app.delete("/data/:id", hapusDataData);

// Endpoint Login
app.post("/login", login);

app.listen(PORT, () => {
    console.log(`Server berjalan di PORT : ${PORT}`)
});
