const test=require("node:test");
const assert=require("node:assert/strict");
const {evaluate}=require("../signal-gate");

const candidate={side:"BUY",entry:4200,sl:4190,tp1:4210,tp2:4220,tp3:4230,atr:10};
const quote={ok:true,price:4201,bid:4200.9,ask:4201.1,age:3,source:"XM MT5"};

test("offers a qualifying setup without requiring unproven backtest flags",()=>{
  const result=evaluate({candidate,quote});
  assert.equal(result.eligible,true);
  assert.equal(result.validationStatus,"UNVALIDATED");
  assert.match(result.reason,/decide manually/);
});

test("blocks stale or unavailable quotes",()=>{
  assert.equal(evaluate({candidate,quote:{...quote,age:21}}).eligible,false);
  assert.equal(evaluate({candidate,quote:{...quote,ok:false}}).eligible,false);
  assert.equal(evaluate({candidate,quote:{...quote,age:181,source:"XAUS"}}).eligible,false);
});

test("blocks malformed levels and wrong directional ordering",()=>{
  assert.equal(evaluate({candidate:{...candidate,tp2:4205},quote}).eligible,false);
  assert.equal(evaluate({candidate:{...candidate,sl:4210},quote}).eligible,false);
});

test("blocks a quote that has moved too far from entry",()=>{
  assert.equal(evaluate({candidate,quote:{...quote,price:4210}}).eligible,false);
});

test("blocks an excessive or invalid bid/ask spread",()=>{
  assert.equal(evaluate({candidate,quote:{...quote,bid:4198,ask:4202}}).eligible,false);
  assert.equal(evaluate({candidate,quote:{...quote,bid:4202,ask:4201}}).eligible,false);
});

test("validates SELL level ordering",()=>{
  const sell={side:"SELL",entry:4200,sl:4210,tp1:4190,tp2:4180,tp3:4170,atr:10};
  assert.equal(evaluate({candidate:sell,quote}).eligible,true);
});

test("does not invent a signal when there is no technical candidate",()=>{
  assert.equal(evaluate({candidate:null,quote}).eligible,false);
});


test("blocks unknown direction and non-finite market values",()=>{
  assert.equal(evaluate({candidate:{...candidate,side:"HOLD"},quote}).eligible,false);
  assert.equal(evaluate({candidate,quote:{...quote,price:NaN}}).eligible,false);
  assert.equal(evaluate({candidate,quote:{...quote,age:-1}}).eligible,false);
});

test("allows a fresh non-XM reference quote only within its longer freshness limit",()=>{
  assert.equal(evaluate({candidate,quote:{...quote,source:"XAUS",age:180}}).eligible,true);
  assert.equal(evaluate({candidate,quote:{...quote,source:"XAUS",age:181}}).eligible,false);
});
