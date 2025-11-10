let hide = document.getElementById('hide')
let wechatQR = document.getElementById('wechatQR')
let change = document.getElementById('change')
hide.onchange = function(){
    console.log(111);
    wechatQR.style.display = 'inline-block';
    change.style.display = 'block';
    hide.style.display = 'block';
    hide.style.width = '485px';
}