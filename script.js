function show(val){
    document.getElementById("screen").value += val;
}

function clr(){
    document.getElementById("screen").value = "";
}

function back(){
    let v = document.getElementById("screen").value;
    document.getElementById("screen").value = v.slice(0,-1);
}

function calculate(){
    let ans = document.getElementById("screen").value;
    try{
        document.getElementById("screen").value = eval(ans);
    }
    catch(err){
        document.getElementById("screen").value = "Error";
    }
}