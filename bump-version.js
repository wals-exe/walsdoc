/* Naikkan nomor versi walsDoc di semua file sekaligus.
   Pakai (dari folder repo):   node GITHUB-UPDATE/bump-version.js 3.7.0
   Mengubah: manifest.xml (2 tempat), js/csi.js, jsx/host.jsx, dan judul "CARA INSTALL.txt". */
var fs=require('fs'), path=require('path');
var v=process.argv[2];
if(!v||!/^\d+\.\d+\.\d+$/.test(v)){ console.log('Tulis versinya, contoh:  node GITHUB-UPDATE/bump-version.js 3.7.0'); process.exit(1); }
var base=path.join(__dirname,'..','walsDoc-Installer'), ext=path.join(base,'ProTextPresets'), n=0;
function edit(file,fn,label){
  var s=fs.readFileSync(file,'utf8'), t=fn(s);
  if(t===s){ console.log('  (tidak berubah) '+label); return; }
  fs.writeFileSync(file,t); n++; console.log('  OK  '+label);
}
edit(path.join(ext,'CSXS','manifest.xml'),function(s){
  return s.replace(/ExtensionBundleVersion="[^"]*"/,'ExtensionBundleVersion="'+v+'"').replace(/(<Extension Id="com\.walsdoc\.motion\.panel" Version=")[^"]*(")/,'$1'+v+'$2'); },'CSXS/manifest.xml');
edit(path.join(ext,'js','csi.js'),function(s){ return s.replace(/ver:'[^']*'/,"ver:'"+v+"'"); },'js/csi.js');
edit(path.join(ext,'jsx','host.jsx'),function(s){ return s.replace(/var ZP_HOST_VER = '[^']*';/,"var ZP_HOST_VER = '"+v+"';"); },'jsx/host.jsx');
var ci=path.join(base,'CARA INSTALL.txt');
if(fs.existsSync(ci)) edit(ci,function(s){ return s.replace(/CATATAN VERSI [0-9.]+/,'CATATAN VERSI '+v).replace(/\(v[0-9.]+\)/,'(v'+v+')'); },'CARA INSTALL.txt');
console.log('Selesai. Versi sekarang '+v+'. Lanjut: git add -A && git commit -m "v'+v+'" && git tag v'+v+' && git push && git push --tags');
