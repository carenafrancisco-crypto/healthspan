function demographic(table,group,age,goal){
 const rows=table.groups[group];if(!rows)throw Error("Unknown demographic group");
 const start=rows.find(r=>r.age===age);if(!start)throw Error("Exact table age required");
 if(!Number.isInteger(goal)||goal<age||goal>120)throw Error("Invalid goal");
 const curve=rows.filter(r=>r.age>=age).map(r=>({age:r.age,survival:r.lx/start.lx,death:1-r.lx/start.lx}));
 const atGoal=curve.find(r=>r.age===goal);
 return {kind:"demographic_reference",meanAge:age+start.ex,goal,goalSurvival:atGoal?.survival??null,curve,horizons:[10,20,30,40].map(t=>({years:t,death:curve.find(r=>r.age===age+t)?.death??null}))};
}
function calibrateToy(eta,weights,target){
 if(eta.length!==weights.length||!eta.length||eta.some(x=>!Number.isFinite(x))||weights.some(x=>!Number.isFinite(x)||x<0)||weights.reduce((a,b)=>a+b,0)<=0||!(target>0&&target<1))throw Error("Invalid toy inputs");
 const logistic=x=>x>=0?1/(1+Math.exp(-x)):Math.exp(x)/(1+Math.exp(x));
 const mean=a=>eta.reduce((s,x,i)=>s+weights[i]*logistic(a+x),0)/weights.reduce((a,b)=>a+b,0);
 let lo=-Math.max(...eta)-80,hi=-Math.min(...eta)+80;
 for(let i=0;i<160;i++){const mid=(lo+hi)/2;if(mean(mid)<target)lo=mid;else hi=mid}
 const intercept=(lo+hi)/2;return {intercept,risks:eta.map(x=>logistic(intercept+x)),mean:mean(intercept),synthetic:true};
}
export {demographic,calibrateToy};
