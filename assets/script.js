
(function(){
  const t=document.getElementById('navtoggle'), l=document.getElementById('navlinks');
  if(t && l){t.addEventListener('click',()=>l.classList.toggle('open'));}
  document.querySelectorAll('.nav-item.has-mega > a').forEach(a=>{
    a.addEventListener('click', e=>{
      if(window.innerWidth<=980){e.preventDefault(); a.parentElement.classList.toggle('open');}
    });
  });
  const form=document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const data=new FormData(form);
      const lines=[];
      ['姓名/公司','联系方式','邮箱','目标市场','需要的服务','当前情况'].forEach(k=>{
        const v=data.get(k)||''; lines.push(k+': '+v);
      });
      location.href='mailto:hello@runworld.cn?subject='+encodeURIComponent('申请出海合规体检')+'&body='+encodeURIComponent(lines.join('\n'));
    });
  }
  document.querySelectorAll('[data-copy]').forEach(btn=>btn.addEventListener('click',()=>{
    const txt=btn.getAttribute('data-copy'); navigator.clipboard && navigator.clipboard.writeText(txt); btn.textContent='已复制'; setTimeout(()=>btn.textContent='复制微信号',1600);
  }));
})();
