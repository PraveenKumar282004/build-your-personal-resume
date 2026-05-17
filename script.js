import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
    getDatabase,
    ref,
    push
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyBKb-XWiXGvG-VEk8K9pUntHrX_xtta-nw",
    authDomain: "resume-builder-f5bf6.firebaseapp.com",
    databaseURL: "https://resume-builder-f5bf6-default-rtdb.firebaseio.com/",
    projectId: "resume-builder-f5bf6",
    storageBucket: "resume-builder-f5bf6.firebasestorage.app",
    messagingSenderId: "804711061471",
    appId: "1:804711061471:web:ba8aef26bb73f3d18f166a"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

let generateBtn = document.getElementById("generateBtn");
let saveBtn = document.getElementById("saveBtn");
let downloadBtn = document.getElementById("downloadBtn");

generateBtn.addEventListener("click", function(){

    document.getElementById("previewName").innerText =
        document.getElementById("name").value;

    document.getElementById("previewJobTitle").innerText =
        document.getElementById("jobTitle").value;

    document.getElementById("previewAddress").innerText =
        document.getElementById("address").value;

    document.getElementById("previewEmail").innerText =
        document.getElementById("email").value;

    document.getElementById("previewPhone").innerText =
        document.getElementById("phone").value;

    document.getElementById("previewSummary").innerText =
        document.getElementById("summary").value;

    document.getElementById("previewExperience").innerText =
        document.getElementById("experience").value;

    document.getElementById("previewEducation").innerText =
        document.getElementById("education").value;

    document.getElementById("previewSkills").innerText =
        document.getElementById("skills").value;

    document.getElementById("previewAdditional").innerText =
        document.getElementById("additional").value;

});

saveBtn.addEventListener("click", function(){

    let resumeData = {
        name: document.getElementById("name").value,
        jobTitle: document.getElementById("jobTitle").value,
        address: document.getElementById("address").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        summary: document.getElementById("summary").value,
        experience: document.getElementById("experience").value,
        education: document.getElementById("education").value,
        skills: document.getElementById("skills").value,
        additional: document.getElementById("additional").value
    };

    push(ref(database, "resumes"), resumeData);

    alert("Resume saved successfully");

});

downloadBtn.addEventListener("click", function(){

    let resume = document.getElementById("resumePreview").innerHTML;

    let newWindow = window.open("", "", "width=800,height=900");

    newWindow.document.write(`
        <html>
        <head>
            <title>Resume PDF</title>
            <style>
                body{
                    font-family: Arial, sans-serif;
                    padding: 30px;
                    color: black;
                    background: white;
                }

                .top-section{
                    border-bottom: 3px solid #2b78c5;
                    padding-bottom: 15px;
                    margin-bottom: 20px;
                }

                .top-section h2{
                    font-size: 34px;
                    letter-spacing: 1px;
                    color: #222;
                    text-transform: uppercase;
                    margin-bottom: 5px;
                }

                .top-section h4{
                    color: #555;
                    margin: 6px 0;
                    font-size: 18px;
                }

                .top-section p{
                    font-size: 15px;
                    color: #333;
                }

                .resume-section{
                    margin-bottom: 22px;
                }

                .resume-section h3{
                    color: #2b78c5;
                    border-top: 2px solid #2b78c5;
                    border-bottom: 2px solid #2b78c5;
                    padding: 5px 0;
                    margin-bottom: 10px;
                    font-size: 18px;
                }

                .resume-section p{
                    line-height: 1.6;
                    white-space: pre-line;
                    font-size: 15px;
                }
            </style>
        </head>
        <body>
            ${resume}
        </body>
        </html>
    `);

    newWindow.document.close();
    newWindow.print();

});

console.log("Firebase Connected Successfully");