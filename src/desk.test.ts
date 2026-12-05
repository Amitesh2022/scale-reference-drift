import {expect,it} from 'vitest'
import {fresh,select,toDraft,evidenceCsv,pendingGap,categories,stages} from './desk'
const row=(id:string,title:string,stage:string,due:string,amount:number)=>({...fresh(),id,title,stage,due,owner:'Review team',amount,target:3})
it('combines search, category and progress and prioritises unfinished work',()=>{
 const data=[row('a','Later',stages[0],'2027-02-20',6),row('b','Sooner',stages[0],'2027-02-01',2),row('c','Other stage',stages[1],'2027-02-01',2)]
 expect(select(data,'review team',categories[0],'due',stages[0]).map(r=>r.id)).toEqual(['b','a'])
 expect(select(data,'review team',categories[0],'attention',stages[0]).map(r=>r.id)).toEqual(['a','b'])
 expect(pendingGap(data[1])).toBe(0)
 expect(select(data,'missing','','title')).toEqual([])
})
it('enforces the paired values and completion rule',()=>{
 const input={...fresh(),title:' Sample ',owner:'Example',context:'SCALE-27',due:'2027-02-10',notes:'The repeat check recorded two grams of drift against the internal three gram limit.',amount:6,target:3}
 expect(()=>toDraft(fresh())).toThrow('Complete every field')
 expect(toDraft(input).title).toBe('Sample')
 expect(()=>toDraft({...input,target:0})).toThrow('whole number')
 expect(()=>toDraft({...input,context:'BAD'})).toThrow('Enter a reference')
 expect(()=>toDraft({...input,stage:stages[2]})).toThrow('Reduce or resolve the measured drift before marking within limit.')
 expect(toDraft({...input,amount:2,stage:stages[2]}).stage).toBe(stages[2])
})
it('exports closed evidence with both quantities and protects spreadsheet cells',()=>{
 const closed={...row('7','+review',stages[2],'2027-02-01',3),notes:'Checked.'}
 const csv=evidenceCsv([closed,row('8','Unfinished',stages[0],'2027-02-02',2)])
 expect(csv).toContain('"Absolute drift (g)","Internal drift limit (g)"')
 expect(csv).toContain('"\'+review"')
 expect(csv).not.toContain('Unfinished')
})
