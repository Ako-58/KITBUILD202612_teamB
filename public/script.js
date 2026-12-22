console.log("こんにちは")
const button = document.getElementById("button");
console.log(button)
const result=document.getElementById("result");
console.log(result)
const text=document.getElementById("text");
console.log(text)

button.addEventListener("click",function(){
    if (text.value.trim()===""){
        result.textContent="内容を入力してください";
        console.log("内容を入力してください");
        return;
    }

    result.textContent="要約中...";
    button.disabled=true;
    button.textContent="要約中...";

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
           console.log(data);
            result.textContent="";
            
            // サーバーから { error: "..." } が返ってきたら表示して終了する
            if (data.error){
                result.textContent=data.error
                return;
            }


            // 「概要」の見出しと本文（<p>）
            const summaryHeading=document.createElement("h3");
            summaryHeading.textContent="概要";
            result.appendChild(summaryHeading);

            const summaryP=document.createElement("p");
            summaryP.textContent=data.summary
            result.appendChild(summaryP);

            // 「重要事項」の見出しと箇条書き（<ul> と <li>）
            const keyPoints=document.createElement("h3");
            keyPoints.textContent="重要事項";
            result.appendChild(keyPoints);

            const ul = document.createElement("ul");
            data.keyPoints.forEach((item) => {
                const li = document.createElement("li");
                li.textContent = item;
                ul.appendChild(li);
            });
                result.appendChild(ul);
        })
             .catch(error=>{
                console.log("通信エラー:", error);
                result.textContent="サーバーとの通信に失敗しました。しばらくしてからもう一度試してください"
            })
            .finally(()=>{
                button.disabled=false;
                button.textContent="要約する";
            });
});
 

