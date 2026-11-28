const test=require("node:test");
const assert=require("node:assert/strict");
const {evaluate}=require("../signal-gate");

const candidate={side:"BUY",entry:4200,sl:4190,tp1:4210,tp2:4220,tp3:4230,atr:10};
const quote={ok:true,price:4201,bid:4200.9,ask:4201.1,age:3,source:"XM MT5"};
const passed={outOfSamplePassed:true,forwardPaperPassed:true};

test("fails closed until both independent validations pass",()=>{
  const result=evaluate({candidate,quote,validation:{outOfSamplePassed:true,forwardPaperPassed:false}});
  assert.equal(result.allowed,false);
  assert.match(result.reason,/forward paper validation/);
});

test("allows a fully validated, fresh, correctly ordered BUY candidate",()=>{
  assert.equal(evaluate({candidate,quote,validation:passed}).allowed,true);
});

test("blocks stale or unavailable quotes",()=>{
  assert.equal(evaluate({candidate,quote:{...quote,age:21},validation:passed}).allowed,false);
  assert.equal(evaluate({candidate,quote:{...quote,ok:false},validation:passed}).allowed,false);
});

test("blocks malformed levels and wrong directional ordering",()=>{
  assert.equal(evaluate({candidate:{...candidate,tp2:4205},quote,validation:passed}).allowed,false);
  assert.equal(evaluate({candidate:{...candidate,sl:4210},quote,validation:passed}).allowed,false);
});

test("blocks a quote that has moved too far from entry",()=>{
  assert.equal(evaluate({candidate,quote:{...quote,price:4210},validation:passed}).allowed,false);
});

test("blocks an excessive bid/ask spread",()=>{
  assert.equal(evaluate({candidate,quote:{...quote,bid:4198,ask:4202},validation:passed}).allowed,false);
});

test("validates SELL level ordering",()=>{
  const sell={side:"SELL",entry:4200,sl:4210,tp1:4190,tp2:4180,tp3:4170,atr:10};
  assert.equal(evaluate({candidate:sell,quote,validation:passed}).allowed,true);
});
