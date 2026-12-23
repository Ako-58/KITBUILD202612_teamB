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

const fileInput=document.getElementById("fileInput");
const fileStatus = document.getElementById("fileStatus");
 
fileInput.addEventListener("change", async()=>{
    const file=fileInput.files[0];
    if(!file) return;

    // 1. .txt ファイルかチェック
    const isTxt=file.name.toLowerCase().endsWith(".txt")||file.type==="text/plain";
    if(!isTxt){
        fileStatus.textContent=".txtファイルを選択してください";
        fileInput.value="";
        return;
    }

    // 2. サイズ上限チェック（50KBまで
    const MAX_SIZE=50*1024;
    if(file.size>MAX_SIZE){
        fileStatus.textContent="ファイルサイズが大きすぎます（50KB以下にしてください）";
        fileInput.value="";
        return;
    }

    try{
        const content=await file.text();
        // 3. 中身が空でないかチェック
        if(content.trim()===""){
            fileStatus.textContent="ファイルの中身が空です";
            return;
        }
        // 入力欄に反映
        text.value=content;
        fileStatus.textContent=`読み込みました: ${file.name}`;
    } catch(error){
        console.error("ファイル読み込みエラー:", error);
        fileStatus.textContent="ファイルの読み込みに失敗しました";
    }finally{
        // 同じファイルをもう一度選び直せるようにリセット
        fileInput.value = "";
    }
})

