const copy=document.getElementById('copy')
const hint=document.getElementById('browser-note')
const address=document.getElementById('address')
hint.hidden=!/MicroMessenger|QQ\/|Weibo|DingTalk|Lark/i.test(navigator.userAgent)
copy.addEventListener('click',async()=>{
 const url=new URL('../iphone/',document.querySelector('a.visit').href).href
 try{
    await navigator.clipboard.writeText(url)
    copy.textContent='已复制链接'
    setTimeout(()=>{copy.textContent='复制安装页链接'},2000)
 }catch{
    address.textContent=url
    address.hidden=false
    copy.textContent='长按下方网址复制'
 }
})
