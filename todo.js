const addbtn=document.querySelector('#addbtn');
const textbtn=document.querySelector('#text');
let newtext;


addbtn.addEventListener('click',(e)=>{
   
    newtext=textbtn.value;
    let newdiv=document.createElement('input');
    // newdiv.innerHTML="<input type="text" id="text" value="">";
    newdiv.type='text';
    newdiv.value=newtext
    newdiv.readOnly='true';
    addbtn.after(newdiv);

    

    let edit=document.createElement('button');
    edit.innerText='edit';
    
    

    let deletee=document.createElement('button');
    deletee.innerText='delete';
  
   
    let con=document.createElement('div');
    con.append(newdiv);
    con.append(edit);
    con.append(deletee);

    addbtn.after(con);


    deletee.onclick=(e)=>{
        con.remove();
    }
    edit.onclick=(e)=>{
      
       if(edit.innerText=='edit'){
         newdiv.readOnly=false
       }
    const post={
      firstn:'rupesg',
      age:18,
      run:function(){
         console.log("speed");
      }
    }

    let strobj=JSON.stringify(post);
    localStorage.setItem("post",strobj);

       newdiv.focus();
    }
    textbtn.value='';
})

