(function(){
'use strict';
function pad(n){return String(n).padStart(2,'0')}
function iso(y,m,d){return y+'-'+pad(m)+'-'+pad(d)}
function feeStartForAdmission(dateStr){
  var p=String(dateStr||'').slice(0,10).split('-').map(Number);
  if(p.length!==3||!p[0]||!p[1]||!p[2])return null;
  var y=p[0],m=p[1],d=p[2],startY=y,startM=m;
  // Owner rule 2026-12-14: admission by the 10th -> fees start 1st of same month.
  // Admission on/after 13th -> fees start 1st of next month. 11-12th kept same-month
  // (owner named 12-13 as the change point; flagged for confirmation in V95 notes).
  if(d>=13){startM++;if(startM>12){startM=1;startY++;}}
  var dueY=startY,dueM=startM;
  // Monthly fee due by the 5th of the fee month; if admission is after the 5th
  // in a same-month start, first due date rolls to 5th of next month.
  if(startY===y&&startM===m&&d>5){dueM++;if(dueM>12){dueM=1;dueY++;}}
  return {admissionDate:iso(y,m,d),feeStartDate:iso(startY,startM,1),firstDueDate:iso(dueY,dueM,5),
    rule:d<=10?'by-10th-same-month':(d>=13?'after-12-13-next-month':'11-12th-same-month-confirm')};
}
function note(){
  var inp=document.querySelector('input[type="date"][id*="adm" i],input[type="date"][name*="adm" i]');
  if(!inp)return;
  var r=feeStartForAdmission(inp.value);if(!r)return;
  var el=document.getElementById('aehFeeRuleNote');
  if(!el){el=document.createElement('div');el.id='aehFeeRuleNote';el.className='aeh-fee-rule-note';inp.insertAdjacentElement('afterend',el);}
  el.textContent='Fees start: '+r.feeStartDate+' · First due by: '+r.firstDueDate;
  inp.dataset.feeStartDate=r.feeStartDate;inp.dataset.firstDueDate=r.firstDueDate;
}
function purgeFalseData(backupVerified){
  if(backupVerified!==true)return {ok:false,reason:'backup-not-verified'};
  if(!window.AEH||!AEH.db)return {ok:false,reason:'db-not-loaded'};
  var db=AEH.db,today=(AEH.today?AEH.today():new Date().toISOString().slice(0,10));
  var risky=(db.students||[]).filter(function(s){return String(s.admDate||'')>=today});
  if(risky.length)return {ok:false,reason:'today-students-exist',students:risky.map(function(s){return s.name+' '+s.admissionNo+' '+s.admDate})};
  var before={};['students','charges','payments','attendance','marks','examAttempts','chapterExamResults','certs'].forEach(function(k){before[k]=(db[k]||[]).length});
  ['students','charges','payments','demandSlips','attendance','marks','examAttempts','chapterExamResults','homeworkDone','videoProgress','answerChecks','certs','tcs','bioImports','messages','activityLog'].forEach(function(k){db[k]=[]});
  db.examSnaps={};if(db.library)db.library.issues=[];
  db.registrations=(db.registrations||[]).filter(function(r){return String(r.date||'').slice(0,10)>=today});
  db.enquiries=(db.enquiries||[]).filter(function(r){return String(r.date||r.createdAt||'').slice(0,10)>=today});
  if(db.settings)db.settings.admSeq=1;
  try{Object.keys(localStorage).filter(function(k){return k.indexOf('aeh_live_')===0||k.indexOf('aeh_lock_')===0}).forEach(function(k){localStorage.removeItem(k)});}catch(e){}
  if(AEH.activity)AEH.activity('false_data_purged','',JSON.stringify(before));
  if(AEH.persist)AEH.persist('False/demo data removed — ready for new admissions');
  if(window.CloudSync&&CloudSync.pushNow)CloudSync.pushNow();
  return {ok:true,before:before,admSeq:db.settings&&db.settings.admSeq};
}
window.AEH=window.AEH||{};AEH._v95=true;AEH.feeStartForAdmission=feeStartForAdmission;
window.AEH_V95={feeStartForAdmission:feeStartForAdmission,purgeFalseData:purgeFalseData};
document.addEventListener('DOMContentLoaded',function(){document.addEventListener('change',note);setTimeout(note,800);});
if(typeof module!=='undefined'&&module.exports)module.exports={feeStartForAdmission:feeStartForAdmission};
})();
