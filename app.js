import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendPasswordResetEmail,signOut,updateProfile} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getFirestore,collection,addDoc,getDocs,deleteDoc,doc} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js';
const app=initializeApp({apiKey:"AIzaSyAeIA_W4_NgWl6OdB06R33F97acGaRzerA",authDomain:"evalio-9f417.firebaseapp.com",projectId:"evalio-9f417",storageBucket:"evalio-9f417.firebasestorage.app",messagingSenderId:"520477992612",appId:"1:520477992612:web:ba7903a9956ac365fda831"});
import {renderBank} from './questions.js?v=1.1';
import {renderExams} from './examinations.js?v=1.3';
import {renderRubrics} from './rubrics.js?v=1.4';
import {renderStudents,renderAssessments} from './assessments.js?v=1.5';
import {renderAnalytics,renderBackup} from './reports.js?v=1.6';
import {renderDemo} from './demo.js?v=1.6.1';
const auth=getAuth(app),db=getFirestore(app),$=id=>document.getElementById(id);let user=null,page='Dashboard',generation=0;
const status=s=>$('status').textContent=s;const run=async fn=>{try{status('');await fn()}catch(e){status(e.code==='permission-denied'?'Database access denied. Check Firestore rules.':e.message)}};
$('login').onsubmit=e=>{e.preventDefault();run(()=>signInWithEmailAndPassword(auth,$('email').value.trim(),$('password').value))};
$('signup').onclick=()=>{if($('login').reportValidity())run(()=>createUserWithEmailAndPassword(auth,$('email').value.trim(),$('password').value))};
$('reset').onclick=()=>{if($('email').reportValidity())run(async()=>{await sendPasswordResetEmail(auth,$('email').value.trim());status('If the account exists, a reset email will be sent.')})};
$('logout').onclick=()=>run(async()=>{$('nav').close();await signOut(auth)});
const pages=['Dashboard','Question Bank','Examinations','Rubrics','Students','Assessments','Analytics','Backup','Profile','Demo Workspace'];
for(const name of pages){const b=document.createElement('button');b.textContent=name;if(name==='Demo Workspace'){b.id='demo-link';b.hidden=true}b.onclick=()=>{if(!user)return;page=name;$('nav').close();run(render)};$('links').append(b)}
const trashSvg='<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/></svg>';
function compactDeletes(){for(const b of document.querySelectorAll('button:not(.delete-icon)')){const label=b.textContent.trim();if(/^Delete(?: (?:this )?(?:question|examination|exam|rubric|record|set|saved set))?$/i.test(label)){b.classList.add('delete-icon');b.setAttribute('aria-label',label);b.title=label;b.innerHTML=trashSvg}}}
new MutationObserver(compactDeletes).observe(document.body,{childList:true,subtree:true});
function element(tag,text){const el=document.createElement(tag);el.textContent=text;return el}
async function render(){const token=++generation;const v=$('view');v.replaceChildren();if(!user)return;$('greeting').textContent='Hello, '+(user.displayName||'Teacher');v.append(element('h2',page));
if(page==='Demo Workspace'){if(user.email?.toLowerCase()!=='sample@gmail.com')return;const uid=user.uid;await renderDemo({root:v,db,uid,active:()=>token===generation&&auth.currentUser?.uid===uid,run,status});return}
if(page==='Dashboard'){const grid=element('div','');grid.className='dashboard-links';for(const name of ['Subjects','Classes']){const b=element('button',name);b.type='button';b.onclick=()=>{page=name;run(render)};grid.append(b)}v.append(grid,element('p','Manage your teaching workspace.'));return}
if(page==='Subjects'||page==='Classes'){const back=element('button','‹ Dashboard');back.className='back-link';back.type='button';back.onclick=()=>{page='Dashboard';run(render)};v.prepend(back)}
if(page==='Question Bank'){await renderBank({root:v,db,uid:user.uid,active:()=>token===generation,run,status});return}
if(page==='Examinations'){await renderExams({root:v,db,uid:user.uid,active:()=>token===generation,run,status});return}
if(page==='Rubrics'){await renderRubrics({root:v,db,uid:user.uid,active:()=>token===generation,run,status});return}
if(page==='Students'||page==='Assessments'){await (page==='Students'?renderStudents:renderAssessments)({root:v,db,uid:user.uid,active:()=>token===generation,run,status});return}
if(page==='Analytics'||page==='Backup'){await (page==='Analytics'?renderAnalytics:renderBackup)({root:v,db,uid:user.uid,active:()=>token===generation,run,status});return}
const form=document.createElement('form'),label=element('label',page==='Profile'?'Your name':page==='Subjects'?'Subject name':'Class name'),input=document.createElement('input');input.required=true;input.maxLength=100;label.append(input);form.append(label,element('button','Save'));v.append(form);
if(page==='Profile'){input.value=user.displayName||'';form.onsubmit=e=>{e.preventDefault();run(async()=>{if(!input.value.trim())return;await updateProfile(user,{displayName:input.value.trim()});await render();status('Profile saved.')})};return}
const col=collection(db,'evalio_users',user.uid,page.toLowerCase());form.onsubmit=e=>{e.preventDefault();run(async()=>{const name=input.value.trim();if(!name)return;const b=form.querySelector('button');b.disabled=true;try{await addDoc(col,{name});await render();status('Saved.')}finally{b.disabled=false}})};
const snap=await getDocs(col);if(token!==generation)return;const docs=snap.docs.sort((a,b)=>a.data().name.localeCompare(b.data().name));if(!docs.length)v.append(element('p','No records yet.'));for(const item of docs){const row=document.createElement('div');row.className='item';row.append(element('span',item.data().name));const del=element('button','Delete');del.type='button';del.onclick=()=>{if(confirm('Delete this record?'))run(async()=>{await deleteDoc(doc(col,item.id));await render()})};row.append(del);v.append(row)}}
onAuthStateChanged(auth,u=>{document.querySelectorAll('dialog.bank-dialog,#evalio-print').forEach(d=>d.remove());user=u;$('demo-link').hidden=u?.email?.toLowerCase()!=='sample@gmail.com';generation++;page='Dashboard';$('auth').hidden=!!u;$('workspace').hidden=!u;$('logout').hidden=!u;$('links').hidden=!u;$('password').value='';$('view').replaceChildren();if(u)run(render)});
$('menu').onclick=()=>$('nav').showModal();$('close').onclick=()=>$('nav').close();$('nav').onclick=e=>{if(e.target===$('nav')){const r=$('nav').getBoundingClientRect();if(e.clientX>r.right||e.clientX<r.left)$('nav').close()}};
$('install').onclick=()=>{$('nav').close();$('welcome').showModal()};$('dismiss').onclick=()=>{if($('skip').checked)localStorage.setItem('evalio-welcome','1');$('welcome').close()};if(!localStorage.getItem('evalio-welcome'))$('welcome').showModal();
$('refresh').onclick=()=>run(async()=>{const reg=await navigator.serviceWorker?.getRegistration();if(reg)await reg.update();location.reload()});if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>status('Offline shell unavailable.'));
