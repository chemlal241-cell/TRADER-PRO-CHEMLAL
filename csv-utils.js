(function(root,factory){
  const api=factory();
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  if(root)root.TPCSV=api;
})(typeof window!=="undefined"?window:globalThis,function(){
  function escapeCell(value){
    const text=String(value??"");
    // Prefix formula-like cells before CSV quoting so spreadsheet apps treat them as text.
    const safe=/^[\\s\\u0000-\\u001f]*[=+\\-@]/.test(text)?"'"+text:text;
    return '"'+safe.replace(/"/g,'""')+'"';
  }
  return Object.freeze({escapeCell});
});
