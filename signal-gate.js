(function(root,factory){
  const api=factory();
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  if(root)root.TPCSignalGate=api;
})(typeof window!=="undefined"?window:globalThis,function(){
  "use strict";
  function evaluate({candidate,quote,validation={},maxEntryAtr=0.5}={}){
    const block=reason=>({allowed:false,reason});
    if(!candidate)return block("No complete technical setup.");
    if(validation.outOfSamplePassed!==true||validation.forwardPaperPassed!==true)
      return block("Independent out-of-sample backtest and forward paper validation have not both passed.");
    if(!quote||quote.ok!==true)return block("No verified fresh market quote.");
    const price=Number(quote.price),age=Number(quote.age),atr=Number(candidate.atr);
    const maxAge=quote.source==="XM MT5"?20:180;
    if(!Number.isFinite(price)||price<=0||!Number.isFinite(age)||age<0||age>maxAge)
      return block("Market quote is invalid or stale.");
    if(!Number.isFinite(atr)||atr<=0)return block("ATR is invalid.");
    const levels=[candidate.entry,candidate.sl,candidate.tp1,candidate.tp2,candidate.tp3].map(Number);
    if(!levels.every(Number.isFinite))return block("Entry, stop-loss or target levels are invalid.");
    const [entry,sl,tp1,tp2,tp3]=levels;
    if(candidate.side==="BUY" ? !(sl<entry&&entry<tp1&&tp1<tp2&&tp2<tp3) :
       candidate.side==="SELL" ? !(sl>entry&&entry>tp1&&tp1>tp2&&tp2>tp3) : true)
      return block("Trade levels do not match the signal direction.");
    const maxDistance=Math.max(atr*maxEntryAtr,price*0.0005);
    if(Math.abs(price-entry)>maxDistance)return block("Live price moved outside the permitted entry zone.");
    if(Number.isFinite(Number(quote.bid))&&Number.isFinite(Number(quote.ask))){
      const spread=Number(quote.ask)-Number(quote.bid);
      if(spread<0||spread>Math.max(atr*0.1,price*0.0002))
        return block("Bid/ask spread is too wide or invalid.");
    }
    return {allowed:true,reason:"All signal safety gates passed."};
  }
  return Object.freeze({evaluate});
});
