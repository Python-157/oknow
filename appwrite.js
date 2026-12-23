// Gemeinsame Appwrite-Konfiguration. appwrite-config.json wird durch GitHub Actions erzeugt.
let account;
async function initAppwrite(){
  if(account)return account;
  const response=await fetch('./appwrite-config.json',{cache:'no-store'});
  if(!response.ok)throw Error('appwrite-config.json fehlt. GitHub Actions prüfen.');
  const config=await response.json();
  if(!config.endpoint||!config.projectId)throw Error('Appwrite-Konfiguration unvollständig.');
  const client=new Appwrite.Client().setEndpoint(config.endpoint).setProject(config.projectId);
  account=new Appwrite.Account(client);return account;
}
function message(text){const el=document.getElementById('status');if(el)el.textContent=text;}
async function currentUser(){try{return await (await initAppwrite()).get()}catch{return null}}
async function requireUser(){const user=await currentUser();if(!user){location.replace('login.html');return null}return user}
async function oauth(provider,link=false){try{
  const a=await initAppwrite();
  if(link&&!await currentUser())throw Error('Bitte zuerst anmelden.');
  const target=new URL(link?'link_accounts.html':'dashboard.html',location.href).href;
  const fail=new URL(link?'link_accounts.html':'login.html',location.href).href;
  await a.createOAuth2Session({provider,success:target,failure:fail});
}catch(e){message(e.message)}}
function bindOAuth(){document.querySelectorAll('[data-provider]').forEach(b=>b.addEventListener('click',()=>oauth(b.dataset.provider,b.dataset.link==='true')))}
async function logout(){try{await(await initAppwrite()).deleteSession({sessionId:'current'});location.href='index.html'}catch(e){message(e.message)}}
