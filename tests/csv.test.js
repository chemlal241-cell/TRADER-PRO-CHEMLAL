const test=require("node:test");
const assert=require("node:assert/strict");
const {escapeCell}=require("../csv-utils");

test("quotes CSV cells and doubles embedded quotes",()=>{
  assert.equal(escapeCell('gold "spot"'), '"gold ""spot"""');
});

test("neutralizes spreadsheet formula prefixes",()=>{
  for(const value of ["=1+1","+SUM(A1:A2)","-2+3","@SUM(A1)","  =cmd()","\\t=1+1"]){
    assert.equal(escapeCell(value).startsWith("\"'"),true,value);
  }
});

test("keeps ordinary numeric and text cells unchanged",()=>{
  assert.equal(escapeCell("123.45"), '"123.45"');
  assert.equal(escapeCell("XAUUSD"), '"XAUUSD"');
});
