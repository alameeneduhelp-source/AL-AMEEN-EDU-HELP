/* Exclude fake Alamin Student from ALL counts; visible in directory/login only */
(function(){if(window.__AEH_ALAMIN_EXCLUDE__)return;window.__AEH_ALAMIN_EXCLUDE__=1;
function isFake(s){return s&&String(s.name||'').trim().toLowerCase()==='alamin student'&&String(s.mobile||'').replace(/\D/g,'').slice(-10)==='9062340275';}
window.AEH_isFakeStudent=isFake;
function wrap(obj,name){if(!obj||typeof obj[name]!=='function'||obj[name].__alaminWrapped)return;var orig=obj[name];
 var fn=function(){var db=this&&this.db;if(!db||!Array.isArray(db.students)||!db.students.some(isFake))return orig.apply(this,arguments);
  var all=db.students;db.students=all.filter(function(s){return !isFake(s);});
  try{return orig.apply(this,arguments);}finally{db.students=all;}};
 fn.__alaminWrapped=1;obj[name]=fn;}
var METHODS=['renderDashboard','renderDashboardLight','fallbackDash','renderFees','feesTotal','feesOutstanding','feesReminders','feeReminderRows','monthDue','feeSummaryHtml','financeData','renderFinance','financeOverview','financeReport','financeCsv','renderPayroll','calcPayroll','payrollCsv','renderAttendance','attReport','attReportRows','renderReports','totals','generateDues','feesGenerate','bulkFeeRun','renderQrAttendance'];
function install(){var A=window.AEH;if(!A)return false;METHODS.forEach(function(m){wrap(A,m);});return true;}
if(!install()){var n=0,t=setInterval(function(){if(install()||++n>50)clearInterval(t);},200);}
})();
