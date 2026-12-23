document.addEventListener('DOMContentLoaded',async()=>{
 bindOAuth();
 const page=document.body.dataset.page;
 try{
  if(['index','login','register'].includes(page)&&await currentUser()){location.replace('dashboard.html');return}
  if(page==='register')document.getElementById('form').addEventListener('submit',async e=>{
   e.preventDefault();const f=e.target;const button=f.querySelector('button[type=submit]');button.disabled=true;message('Registrierung läuft...');
   try{const a=await initAppwrite();await a.create({userId:Appwrite.ID.unique(),name:f.username.value.trim(),email:f.email.value.trim(),password:f.password.value});await a.createEmailPasswordSession({email:f.email.value.trim(),password:f.password.value});location.href='dashboard.html'}catch(err){message(err.message)}finally{button.disabled=false}
  });
  if(page==='login')document.getElementById('form').addEventListener('submit',async e=>{
   e.preventDefault();const f=e.target;const button=f.querySelector('button[type=submit]');button.disabled=true;message('Anmeldung läuft...');
   try{await(await initAppwrite()).createEmailPasswordSession({email:f.email.value.trim(),password:f.password.value});location.href='dashboard.html'}catch(err){message(err.message)}finally{button.disabled=false}
  });
  if(['dashboard','settings','link_accounts'].includes(page)){
   const user=await requireUser();if(!user)return;
   const name=document.getElementById('username');if(name)name.textContent=user.name||user.email;
   const email=document.getElementById('email');if(email)email.textContent=user.email;
   if(page==='settings'){
    document.getElementById('newname').value=user.name||'';
    document.getElementById('nameform').addEventListener('submit',async e=>{e.preventDefault();try{await(await initAppwrite()).updateName({name:document.getElementById('newname').value.trim()});message('Name gespeichert.')}catch(err){message(err.message)}});
   }
   if(page==='link_accounts'){
    const list=await(await initAppwrite()).listIdentities();
    const box=document.getElementById('identities');box.textContent=list.identities.length?list.identities.map(i=>i.provider).join(', '):'Noch keine OAuth-Konten verbunden.';
   }
  }
  document.querySelectorAll('[data-logout]').forEach(b=>b.addEventListener('click',logout));
 }catch(err){message(err.message)}
});
