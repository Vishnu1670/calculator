let outputsc = document.getElementById("output")
function display(num){
    outputsc.value += num;
}
function eql(){
    try{
        outputsc.value = eval(outputsc.value);
    }
    catch(err)
    {
        alert("Invalid")
    }
}
function Clear(){

    outputsc.value="";
}

function del(){
    outputsc.value = outputsc.value.slice(0,-1);
}
