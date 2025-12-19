let p = document.querySelectorAll('p');

let changeColorBtn = document.querySelector('#changeColorBtn');

let grassetto = document.querySelector('#grassetto');

let sparireComparire = document.querySelector('#sparireComparire');

changeColorBtn.addEventListener('click', ()=>{
    p.forEach((p)=> {
        p.style.color = `rgb(${Math.floor(Math.random() * (255 - 0))}, ${Math.floor(Math.random() * (255 - 0))}, ${Math.floor(Math.random() * (255 - 0))})`;
    })
});

grassetto.addEventListener('click', ()=>{
    p.forEach(p => {
    p.classList.toggle('font-custom')
})});

sparireComparire.addEventListener('click', ()=>{
    p.forEach((p)=>{
        p.classList.toggle('sparire');
    })
})