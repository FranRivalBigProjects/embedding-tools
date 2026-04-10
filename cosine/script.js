const res=document.getElementById('res');function run(){
let A=a.value.split(',').map(Number),B=b.value.split(',').map(Number);
let dot=0,na=0,nb=0;
for(let i=0;i<A.length;i++){dot+=A[i]*B[i];na+=A[i]*A[i];nb+=B[i]*B[i];}
res.innerText='Cosine: '+(dot/(Math.sqrt(na)*Math.sqrt(nb)||1)).toFixed(3);
}