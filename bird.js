const IM=new Image();IM.src='bird.png';
function bird(t){
if(!IM.naturalWidth){circle(0,0,22,'#e83030');return}
const i=Math.floor(t/60)%41;
k.drawImage(IM,i%7*170,Math.floor(i/7)*154,170,154,-42,-38,84,76)}
