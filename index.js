import { GoogleGenAI } from "@google/genai";

import "dotenv/config";
import express from "express";
import multer from "multer";
import fs from "fs/promises";
import cors from "cors";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({});

//inisialisasi model AI
const geminiModel = {
    text: "gemini-2.5-flash-lite",
    image: "gemini-2.5-flash",
    audio: "gemini-2.5-flash",
    document: "gemini-2.5-flash-lite",
};

//inisialisasi aplikasi Backend/Server
app.use(cors()); //.use() -->panggil/bikin middleware
//app.use(() ={}} --> pakai middleware sendiri
app.use(express.json()); // --> untuk membolehkan kita menggunakan 'Content-Type: application/json' di header

//inisialisasi route-nya
//.get(), .post(), .put(), .patch(), .delete() --> yang paling umum dipakai
//.options() --> jarang dipakai, karena ini lebih ke preflight (untuk CORS umumnya)

app.post('/generate-text',async(req, res) =>{
    //handle bagaimana request diterima oleh user
    const {body} = req; //object destructuring;

    //guard clause --> satpam
    if (!body){
        //jika body tidak ada isinya
        res.status(400).json({message:"Tidak ada payload yang dikirim!"});
        return; //supaya functionnya berhenti lebih awal
    }

    //satpam untuk cek tipe data dari body-nya
    //req.body =[] //typeof --> object; Array.isArray(isi) //true 
    //req.body ={} //typeof --> object; Array.isArray(isi) //false
    if (typeof body !== 'object') {
        res.status(400).json({message:"Tipe Payloadnya tidak sesuai"});
        return; //supaya functionnya berhenti lebih awal
    }

    const {message} = body;
    if (!message || typeof message !== 'string'){ 
        res.status(400).json({message:"Pesan tidak ada atau format-nya tidak sesuai"});
        return; //supaya functionnya berhenti lebih awal
    }

    //logic dimulai dari sini
    const response =await ai.models.generateContent({
        contents: message,
        model: geminiModel.text,
    });

    res.status(200).json({
        reply: response.text,
    });
});

        

//async function main() {
//  const response = await ai.models.generateContent({
//    model: "gemini-2.5-flash",
//    contents: "Hallo tolong buatkan website landing page dengan basis HTML, CSS, dan JS, dimana CSS-nya menggunakan Tailwind CSS untuk framework styling-nya?",
//  });
//  console.log(response.text);
//}

//await main();

//panggil si app-nya disini
const PORT = 3000;
app.listen(PORT, () => {
    console.log("I LOVE U", PORT);
});

