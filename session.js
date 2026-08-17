function addData(){
    sessionStorage.setItem("name","Abhi")
}
function getData(){
    let data = sessionStorage.getItem("name")
    console.log(data);
    
}

function RemoveData(){
    sessionStorage.removeItem("name")
}

function clearData(){
    sessionStorage.clear()
}