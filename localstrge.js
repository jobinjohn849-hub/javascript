function addData(){
    localStorage.setItem("name","Abhi")
}
function getData(){
    let data = localStorage.getItem("name")
    console.log(data);
    
}

function RemoveData(){
    localStorage.removeItem("name")
}

function clearData(){
    localStorage.clear()
}