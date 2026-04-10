const res=document.getElementById('res');function run(){
let A=a.value.split(',').map(Number),B=b.value.split(',').map(Number);
if(A.length!==B.length){res.innerText='Different dimensions';return;}
let dot=0,na=0,nb=0;
for(let i=0;i<A.length;i++){dot+=A[i]*B[i];na+=A[i]*A[i];nb+=B[i]*B[i];}
let sim=dot/(Math.sqrt(na)*Math.sqrt(nb)||1);
res.innerText='Cosine similarity: '+sim.toFixed(3);
}