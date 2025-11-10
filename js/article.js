const E = window.wangEditor;
const editor = new E( document.getElementById('div1') )
// 配置 server 接口地址
//editor.config.uploadImgServer = axios.defaults.baseURL+'/articleImgupload';
editor.create();

//点击设置后切换编辑器
let seteditnum = 1;//1为默认值是富文本编辑器，2为markdown编辑器
let setedit = document.querySelector('.setedit');
let seteditchange = document.querySelector('.seteditchange');
let setfuwenben = document.querySelector('.setfuwenben');
let setmarkdown = document.querySelector('.setmarkdown');
let fuwenben = document.querySelector('.fuwenben');
let mackdown = document.querySelector('.mackdown');
setedit.onmousedown = function () {
    seteditchange.style.display = 'block';
    setfuwenben.style.display = 'block';
    setmarkdown.style.display = 'block';
    setfuwenben.onclick = function() {
        seteditnum = 1;
        setfuwenben.style.display = 'block';
        setmarkdown.style.display = 'none';
        seteditchange.style.display = 'none';
        if (seteditnum == 1) {
            fuwenben.style.display = 'block';
            mackdown.style.display = 'none';
            axios.post('/editor',{
                editor:seteditnum,
            })
            .then(res=>{ 
                if (res.data.data.affectedRows == 1) {
                alert('编辑器切换成功');
            }
            })
            .catch(err=>{
                console.log(err);
            })
        }
    }
    setmarkdown.onclick = function () {
        seteditnum = 2;
        setmarkdown.style.display = 'block';
        setfuwenben.style.display = 'none';
        seteditchange.style.display = 'none';
        if(seteditnum == 2){
            fuwenben.style.display = 'none';
            mackdown.style.display = 'block';
            axios.post('/editor',{
                editor:seteditnum,
            })
            .then(res=>{
                if (res.data.data.affectedRows == 1) {
                    alert('编辑器切换成功');
                }
            })
            .catch(err=>{
                console.log(err);
            })
        }
    }
}
//新建文章
let divxie = document.getElementById('div1')
let xieCenterTop = document.querySelector('.xieCenterTop');
let xieCenterFoot = document.querySelector('.xieCenterFoot');
let xietitle = document.querySelector('.xietitle');
let xincharu = document.querySelector('.xincharu');
let xieRithttop = document.querySelector('.xieRithttop');
let xietijaio = document.querySelector('.xietijaio');
let textarea = document.getElementById('textarea');
console.log(textarea.innerHTML);
let date = new Date();
let time1 = `${date.getFullYear()}-${(1+date.getMonth()).toString().padStart(2,0)}-${date.getDate().toString().padStart(2,0)}`;
let time2 = `${date.getFullYear()}-${(1+date.getMonth()).toString().padStart(2,0)}-${date.getDate().toString().padStart(2,0)} 
${date.getHours().toString().padStart(2,0)}:${date.getMinutes().toString().padStart(2,0)}:${date.getSeconds().toString().padStart(2,0)}`;
xieRithttop.style.display = 'none';
xieCenterTop.onclick = function () {
    let str = '';
    xieRithttop.style.display = 'block';
    xietitle.value = time1;
    fuwenben.style.display = 'block';
    //str = `<li><div>${time1}</div><button type="button"  value="">删除</button></li>`; 
    str = `<li>${time1}</li>`;
    xincharu.innerHTML += str;
}
//在下方新建文章
let xincharu2 = document.querySelector('.xincharu2');
let xincharu2foot = null;
xieCenterFoot.onclick = function () {
    xincharu2foot = 10;
    let str = '';
    xieRithttop.style.display = 'block';
    xietitle.value = time1;
    fuwenben.style.display = 'block';
    str = `<li>${time1}</li>`;
    xincharu2.innerHTML += str;
}

//页面一加载，就显示当前的文章
function fn() {
    let str = '';
    axios.get('/getTitle')
    .then(res=>{
            for(let i in res.data){
                str += `<li data-aid=${res.data[i].aid}><div>${res.data[i].aTitle }</div><button data-del=${res.data[i].aid} type="button"  value="">删除</button></li>`  ;
            }
            xincharu.innerHTML = str;
         /* for(let i in res.data){
            str +=  res.data[i].aTitle + ' ';
        }
        str =  str.split(' ');
        for (let j = 0; j < str.length - 1; j++) {
           arr[j] = str[j];
        }
        for(let n in arr){
            xincharu.innerHTML += `<li data-aid=${res.data[n].aid}>${arr[n]}</li>`;

        }  */
       // let sn = event.target.dataset.stunum;//event.target.dataset.stunum;获取按钮里面自定义的属性值
    })
    .catch(err=>{
        console.log(err);
    })

}
fn();


//点击对应的文章就显示出数据库中的内容
let xiugai = 1;
let xiugaiaid = null;
xincharu.onclick = function () {
    xiugai = 2;
    let sn = event.target.dataset.aid;
    xiugaiaid = sn;
    axios.post('/xieshow',{
        aid:sn
    })
    .then(res=>{
        fuwenben.style.display = 'block';
        xieRithttop.style.display = 'block';
        xietitle.value = res.data[0].aTitle;
        editor.txt.html(`${res.data[0].aContent}`) // 重新设置编辑器内容 
    })
    .catch(err=>{
        console.log(err);
    })
}

//提交
xietijaio.onclick = function () {
    if (xiugai == 1) {
        axios.post('/xieArticle',{
            aTitle:xietitle.value,
            aContent: editor.txt.html(),
            aTime:time2,        
        })
        .then(res=>{
            if (res.data.data.affectedRows == 1) {
                alert('文章保存成功');
            }
        })
        .catch(err=>{
            console.log(err);
        })
    }
    if (xiugai == 2) {
        axios.post('/editArticle',{
            aid:xiugaiaid,
            aTitle:xietitle.value,
            aContent: editor.txt.html(),
            aTime:time2,        
        })
        .then(res=>{
            if (res.data.data.affectedRows == 1) {
                alert('文章修改成功');
            }
        })
        .catch(err=>{
            console.log(err);
        })
    }
   
}
//写的文章删除
xincharu.onmousedown = function name(params) {
    if (event.target.innerHTML == '删除') {
        let sn = event.target.dataset.del;//event.target.dataset.stunum;获取按钮里面自定义的属性值
   
         axios.get(`/deleteAticle?aid=${sn}`)
        .then(function (response) {
            if (response.data.affectedRows == 1) {
                alert('删除成功,重新刷新页面');
            }else{
                alert('删除失败')
            }
        })
        .catch(function (err) {
            console.log(err);
        })
    
    }
}






