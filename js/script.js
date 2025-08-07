const btn = document.querySelector('#btn');
if (btn) {
    btn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        if(btn.textContent === 'ダークモードにする'){
            btn.textContent = 'ライトモードにする';
        }else {
            btn.textContent = 'ダークモードにする';
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const menu = document.querySelector('#spots'); 
    
    if (menu) { 
        const lists = [
            {
                name: '善光寺',
                img: 'spot-1.jpg',
            },
            {
                name: '地獄谷野猿公苑',
                img: 'spot-2.jpg',
            },
            {
                name: '上高地',
                img: 'spot-3.jpg',
            },
            {
                name: '松本城',
                img: 'spot-4.jpg',
            },
        ];

        for(let i = 0; i < lists.length; i++){
            const {name,img} = lists[i];
            const content = `<div><img src="img/${img}" alt=""><h2>${name}</h2></div>`;
            menu.insertAdjacentHTML('beforeend', content);
        }
    } 
});

const loading = document.querySelector('#loading');
if (loading) {
    window.addEventListener('load',() => {
        loading.classList.add('loaded');
    });
}