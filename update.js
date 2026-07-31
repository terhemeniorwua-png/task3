let update = document.querySelector('.update');
let btn = document.querySelector('.btn')
let para = document.querySelector('.para')

//Build an id="panel" and a button. When the button is clicked, use JavaScript DOM methods to change the div's text to "Panel Updated!" and update its background color, border radius, and text alignment


btn.addEventListener('click', ()=>{
    para.innerHTML = 'Panel Updated!';
    update.style.backgroundColor = 'green';
    update.style.borderRadius = '50px';
    update.style.textAlign = 'right';

})

