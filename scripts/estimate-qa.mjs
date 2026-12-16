import assert from 'node:assert/strict';
import { estimate } from '../src/data/estimate.ts';

const round = Math.round;
const standard = estimate(8000,55,12,8,3.6);
assert.equal(standard.size,5.04);
assert.equal(round(standard.generated),544);
assert.equal(round(standard.used),293);
assert.equal(round(standard.savings),3520);
assert.equal(round(estimate(8000,25,12,8,3.6).savings),1600);
assert.equal(round(estimate(8000,60,12,8,3.6).savings),3840);
assert.equal(estimate(8000,0,12,8,3.6).savings,0);
assert.equal(round(estimate(12000,50,12,8,3.6).savings),4800);
assert.equal(estimate(8000,55,12,16,3.6).savings,standard.savings);
for(const bill of [100,8000,50000,500000]) {
 for(const share of [0,25,55,85,100]) {
  for(const count of [1,8,16,100]) {
   const x = estimate(bill,share,12,count,3.6);
   assert.ok(Number.isFinite(x.savings) && x.savings>=0 && x.savings<=bill);
   assert.ok(x.used<=x.generated && x.used<=bill/12*share/100);
  }
 }
}
console.log('Solar estimator examples and boundary checks passed');
