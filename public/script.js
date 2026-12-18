console.log("こんにちは")
const button = document.getElementById("button");
console.log(button)
const result=document.getElementById("result");
console.log(result)
const text=document.getElementById("text");
console.log(text)

button.addEventListener("click",function(){
    if (text.value.trim()===""){
        console.log("内容を入力してください")
        return;
    }
    console.log("送信しました。")
   // console.log(text.value)
    //result.textContent=text.value

    fetch("/summarize",{
        method:"POST",
        headers: {"Content-Type": "application/json" },
        body: JSON.stringify({content: text.value})
    })
        .then(response=>response.json())
        .then(data=>{
            result.textContent=data.content
            console.log(data.content)
        });
})

