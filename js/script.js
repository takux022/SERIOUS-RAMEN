const checkboxes = document.querySelectorAll('.check');
const botan = document.querySelector('#botan');

checkboxes.forEach(cb => {
    cb.addEventListener('change', () => {
        const isChecked = Array.from(checkboxes).some(box => box.checked);
        botan.disabled = !isChecked;
    });
});
const btn=document.querySelector('#btn');
btn.addEventListener('click',()=>{
    document.body.classList.toggle('dark-theme');
    if(btn.textContent==='ダークモードにする'){
        btn.textContent='ライトモードにする';
    }else{
        btn.textContent='ダークモードにする';
    }
});
const menuData = [
  { name: "醤油ラーメン", price: 750, img: "img/醤油ラーメン.jpg" },
  { name: "塩ラーメン", price: 750, img: "img/塩ラーメン.jpg" },
  { name: "豚骨ラーメン", price: 750, img: "img/豚骨ラーメン.jpg" },
  { name: "味噌ラーメン", price: 750, img: "img/味噌ラーメン.jpg" },
  { name: "まぜそば", price: 800, img: "img/まぜそば.jpg" },
  { name: "タンタンメン", price: 700, img: "img/タンタンメン.jpeg" },
  { name: "つけ麺", price: 800, img: "img/つけ麺.jpg" },
  { name: "油そば", price: 750, img: "img/油そば.jpeg" }
];

function generateMenu() {
  const menuList = document.getElementById("menu-list");
  menuList.innerHTML = "";

  menuData.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="menu-card">
        <img src="${item.img}" alt="${item.name}">
        <p class="name">${item.name}</p>
        <p class="price">￥${item.price}</p>
      </div>
    `;
    menuList.appendChild(li);
  });
}
document.addEventListener("DOMContentLoaded", generateMenu);


