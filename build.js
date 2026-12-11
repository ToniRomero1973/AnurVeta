// Copia engine.js dins de index.html (entre els marcadors) perquè el prototip sigui un sol fitxer.
const fs=require('fs');
const eng=fs.readFileSync(__dirname+'/engine.js','utf8');
let h=fs.readFileSync(__dirname+'/index.html','utf8');
h=h.replace('<script src="engine.js"></script>','<script>/*MOTOR*/</script>');
h=h.replace(/<script>\/\*MOTOR\*\/[\s\S]*?<\/script>/,()=>'<script>/*MOTOR*/\n'+eng+'\n/*FI MOTOR*/</script>');
fs.writeFileSync(__dirname+'/index.html',h);
console.log('ok',h.length);
