function linearPredictor(parameters,design){
 if(parameters.clinical_use!==false||parameters.status!=="extracted_pending_independent_review")throw Error("Research only");
 const names=parameters.terms.map(x=>x.term);
 if(Object.keys(design).length!==names.length||names.some(k=>!Object.hasOwn(design,k)||!Number.isFinite(design[k])))throw Error("Exact finite transformed design vector required");
 if(design.intercept!==1)throw Error("Intercept must be 1");
 if(design.age_sex_interaction!==design.age_minus_20*design.male_indicator||Math.abs(design.age_bmi_interaction-design.age_minus_20*design.bmi_transformed)>1e-10)throw Error("Inconsistent interactions");
 if(design.age_minus_20<0||![0,1].includes(design.male_indicator)||["diabetes_history","irregular_pulse","coronary_history","stroke_history","cancer_history"].some(k=>![0,1].includes(design[k])))throw Error("Invalid encoded category");
 return parameters.terms.reduce((sum,{term,beta})=>sum+beta*design[term],0)
}
function contrast(parameters,a,b){return {kind:"research_encoded_odds_ratio",odds_ratio:Math.exp(linearPredictor(parameters,b)-linearPredictor(parameters,a)),clinical_use:false,causal:false}}
export {linearPredictor,contrast};
