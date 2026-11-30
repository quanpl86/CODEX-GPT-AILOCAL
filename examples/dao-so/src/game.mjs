const question=(seed,step)=>{
  const a=(seed+step*3)%11,b=(seed+step*7)%10;
  return {a,b,operator:'+',answer:a+b};
};
export function createGame(seed=1){
  if(!Number.isInteger(seed)||seed<1||seed>2147483646)throw new RangeError('Seed phải là số nguyên từ 1 đến 2147483646.');
  return {seed,step:0,attempts:0,correct:0,done:false,question:question(seed,0)};
}
export function answer(state,value){
  if(typeof value!=='number'||!Number.isFinite(value))throw new TypeError('Đáp án phải là số hữu hạn.');
  if(!state||!Number.isInteger(state.seed)||state.seed<1||state.seed>2147483646||!Number.isInteger(state.step)||state.step<0||state.step>12||state.correct!==state.step||!Number.isSafeInteger(state.attempts)||state.attempts<state.correct||state.attempts>=Number.MAX_SAFE_INTEGER||state.done!==(state.step===12))throw new TypeError('Trạng thái trò chơi không hợp lệ.');
  const expected=question(state.seed,Math.min(state.step,11));
  if(!state.question||Object.keys(expected).some(key=>state.question[key]!==expected[key]))throw new TypeError('Câu hỏi không khớp trạng thái.');
  if(state.done)return state;
  if(value!==state.question.answer)return {...state,attempts:state.attempts+1};
  const step=state.step+1,done=step===12;
  return {...state,step,attempts:state.attempts+1,correct:state.correct+1,done,question:done?state.question:question(state.seed,step)};
}
