const res=document.getElementById('res');function run(){
let A=a.value.split(',').map(Number),B=b.value.split(',').map(Number);
let sum=0;
for(let i=0;i<A.length;i++){sum+=(A[i]-B[i])**2;}
res.innerText='Euclidean distance: '+Math.sqrt(sum).toFixed(3);
}