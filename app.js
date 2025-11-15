const display=document.getElementById('display')

const button = document.getElementsByClassName('btn')
const backspace=document.getElementById('backspace')

for(let i=0;i<button.length;i++){
  button[i].addEventListener('click',function(){
    const buttonText=this.textContent;

    if(buttonText==='='){
      display.value=eval(display.value);
    }
    else if(buttonText === 'C'){
      display.value='';
    }
    else{
      display.value+=buttonText;
    }

  });
}

//here in slice it just create a new string from 0th index to last index but as in javascript the last index which we give is excluded 
backspace.addEventListener('click', function(){
  display.value = display.value.slice(0, display.value.length-1);
});
