require("dotenv").config()
const { parse } = require("dotenv");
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
            "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model:"openai/gpt-oss-120b",
            messages: [
                {role:"system",content:"あなたは授業ノートの内容を要約をします。授業ノートの内容を「概要」と「重要事項」に分けて、重要事項は文字列の配列でまとめてください。日本語で書いてください。返答はJSON形式のみとし、キーはsummary（文字列）とkeyPoints（文字列の配列）を使ってください。前後の文の説明やあいさつ、Markdownの記号（```json や ** 、- など）は付けないでください。"
                },
                { role: "user", content: `${req.body.content}` }]
        })
        
    });
    const data = await response.json();
    console.log(data);
    const answer=data.choices[0].message.content
    try{
        const parsed=JSON.parse(answer);
        console.log(parsed.summary);//
        console.log(parsed.keyPoints)
        res.json(parsed)
    }
        catch(error){
            console.log("JSONの変換に失敗しました", error);
            res.status(500).json({ error: "要約結果の読み取りに失敗しました" })        
    }
    console.log(answer)
    //res.json({content:answer})
 });

//console.log(process.env.GROQ_API_KEY!==undefined)
app.listen(3000, () => {
    console.log("起動しました");
});

