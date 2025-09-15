window.onload = () => {
    displayContent()
};
function saveContent() {
    const title = document.getElementById('titleInput').value.trim();
    const body=document.getElementById('bodyInput').value.trim();

    if(!title||!body){
        alert("Title and content are required.");
        return;
    }
    const content={
        id: Date.now(),
        title,
        body
    };
    let contents = JSON.parse(localStorage.getItem("cnsContent"))||[];
    contents.push(content);
    localStorage.setItem("cmsContent",JSON.stringify(contents));

    document.getElementById("titleInput").value="";
    document.getElementById("bodyInput").value="";

    displayContent();
}

function displayContent(){
    const contentDiv=document.getElementById("contentDisplay");
    contentDiv.innerHTML="";

    const contents=JSON.parse(localStorage.getItem("cmsContent"))||[];
    contents.forEach((item) =>{
        const card= document.createElement("div");
        card.className="content-card";

        const title=document.createElement("h3");
        title.textContent=item.title;

        const body=document.createElement("p");
        body.textContent=item.body;

        const buttonGroup=document.createElement("div");
        buttonGroup.className = "card-buttons";

        const deleteBtn=document.createElement("button");
        deleteBtn.textContent="Delete";
        deleteBtn.className="delete";
        deleteBtn.onclick=()=>deleteContent(item.id);

        buttonGroup.appendChild(deleteBtn);

        card.appendChild(title);
        card.appendChild(body);
        card.appendChild(buttonGroup);

        contentDiv.appendChild(card);
    })
}

function deleteContent(id){
    let contents=JSON.parse(localStorage.getItem("cmsContent"))||[];
    contents=contents.filter(item=>item.id!==id);
    localStorage.getItem("cmsContent",JSON.stringify(contents));
    displayContent();
}