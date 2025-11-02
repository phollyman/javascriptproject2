// const changeText = ()=> {
//     document.querySelector('#myheader').innerHTML="Programing class"
// }

// const resetHeader = () => {
//    document.querySelector('#myheader').innerHTML="Js for Beginers" 
// }










// const changeText =()=>{
//     if(document.querySelector('#myheader').innerHTML != "Programming Class"){
//         document.querySelector('#myheader').innerHTML = "Programming Class"
//     }else{
//         document.querySelector('#myheader').innerHTML = "JS for Beginners"
//     }
// }










// validate name and email
// const checkName = () =>{
//     if(document.querySelector("#name").value.length < 6){
//         document.querySelector('.msg-name').innerText = 'Please enter minimum of 6 characters';
//     }else{
//         document.querySelector('.msg-name').innerText ='';
//     }
// }

// console.log(document.querySelector('.msg-name').innerText)

// const checkName = () =>{
//     if(document.querySelector("#name").value.length < 6){
//         document.querySelector('.btn').style.background = 'red';
//         document.querySelector('.msg-name').innerText = 'Please enter minimum of 6 characters';
//         document.querySelector('.msg-email').innerText = 'invalid email address';
//     }else{
//         document.querySelector('.msg-name').innerText ='';
//     }
// }

// const checkEmail = () =>{
//     if(document.querySelector("#email").value.length < 6){
//         document.querySelector('.btn').style.background = 'red';
//         // document.querySelector('.msg-name').innerText = 'Please enter minimum of 6 characters';
//         document.querySelector('.msg-email').innerText = 'invalid email address';
//     }else{
//         document.querySelector('.msg-email').innerText ='';
//     }
// }


// const checkEmail = () =>{
//     if(document.querySelector("#email").value.length < 6){
//         document.querySelector('.btn').style.background = 'red';
//         document.querySelector('.msg-name').innerText = 'Please enter minimum of 6 characters';
//         document.querySelector('.msg-email').innerText = 'invalid email address';
//     }else{
//         document.querySelector('.msg-email').innerText ='';
//     }
// }











document.querySelector('.darkmode').addEventListener('click', (e)=>{
    document.querySelector('body').classList.toggle('bg-dark');
});

// const name=document.querySelector('#name');
// const email=document.querySelector('#email');

// const validateInput = () =>{
//     if(document.querySelector("#email").value.length < 6 || document.querySelector("#name").value.length < 6){
//         document.querySelector('.btn').style.background = 'red';
//         document.querySelector('.btn').setAttribute('disabled', '');
//         document.querySelector('.msg-name').innerText = 'Please enter minimum of 6 characters';
//         document.querySelector('.msg-email').innerText = 'invalid email address';
//      }else{
//         document.querySelector('.msg-email').innerText ='';
//         document.querySelector('.msg-name').innerText ='';
//         document.querySelector('.btn').style.background = 'green';
//         document.querySelector('.btn').removeAttribute('disabled', '');
//     }
// }

// const btn=document.querySelector('.btn');
// btn.addEventListener('click', (e)=>{
//     e.preventDefault();
//     // console.log('button clicked');
// });

// name.addEventListener('input', (e)=>{
//     validateInput();
// });

// email.addEventListener('input', (e)=>{
//     validateInput();
// });


const myForm=document.querySelector('#my-form');
const nameInput=document.querySelector('#name');
const emailInput=document.querySelector('#email');
const msgName=document.querySelector('.msg-name');
const msgEmail=document.querySelector('.msg-email');
const userList=document.querySelector('#users');


myForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    if(nameInput.value === '' || emailInput.value === ''){
        msgName.innerText = 'Please enter minimum of 6 characters';
        msgEmail.innerText = 'invalid email address';

        setInterval(()=>{
            msgName.remove();
            msgEmail.remove();
        }, 3000);

    }else{
        const li = document.createElement('li');
        li.innerHTML = `${nameInput.value}: ${emailInput.value}`;
        userList.appendChild(li);
        nameInput.value = "";
        emailInput.value = "";        
    }
});