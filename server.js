require("dotenv").config()
const express = require("express");
const app = express();
app.use(express.json())
app.use(express.static("public"));
/*app.get("/",(req,res)=>{
    res.send("こんにちは")
});
*/
app.post("/summarize", async (req, res) => {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions",{
        method: "POST",
        headers: {
            "Authorization": `Bearer ${process.env.GROQ_API_KEY} `,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model:"openai/gpt-oss-120b",
            messages: [
                {role:"system",content:"あなたは授業ノートの内容を要約をします。授業ノートの内容を「概要」と「重要事項」に分けて、重要事項は箇条書きでまとめてください。日本語で書いてください。"
                },
                { role: "user", content: `${req.body.content}` }]
        })
        
    });
    const data = await response.json();
    console.log(data);
    const answer=data.choices[0].message.content
    console.log(answer)
    res.json({content:answer})
 });

//console.log(process.env.GROQ_API_KEY!==undefined)
app.listen(3000, () => {
    console.log("起動しました");
});

