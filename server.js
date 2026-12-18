const express=require("express");
const app=express();
app.use(express.json())
app.use(express.static("."));
/*app.get("/",(req,res)=>{
    res.send("こんにちは")
});
*/
app.post("/summarize",(req,res)=>{
    console.log(req.body.content)
    res.json({content:req.body.content});
});
app.listen(3000, ()=>{
    console.log("起動しました");
});

