import {createGame,answer as submitAnswer} from './game.mjs';
const $=id=>document.getElementById(id);
let state=createGame(7),awaitingNext=false;
function render(){
  $('progress').value=state.step;$('progress-label').textContent=`${state.step} / 12`;
  $('board').replaceChildren(...Array.from({length:12},(_,i)=>{
    const tile=document.createElement('li');tile.className=`island ${i<state.step?'complete':i===state.step?'current':''}`;
    tile.textContent=i<state.step?`✓ ${i+1}`:`${i===state.step?'● ':''}${i+1}`;
    tile.setAttribute('aria-label',`Đảo ${i+1}: ${i<state.step?'đã khám phá':i===state.step?'hiện tại':'chưa đến'}`);
    if(i===state.step)tile.setAttribute('aria-current','step');return tile;
  }));
  $('step-label').textContent=state.done?'HOÀN THÀNH':`ĐẢO ${state.step+1} / 12`;
  $('equation').textContent=state.done?'12 / 12 ✓':`${state.question.a} + ${state.question.b} = ?`;
  $('answer-form').hidden=state.done;$('recap').hidden=!state.done;$('next').hidden=!awaitingNext||state.done;
  $('answer').disabled=awaitingNext||state.done;$('answer-form').querySelector('button').disabled=awaitingNext||state.done;
  if(state.done)$('summary').textContent=`Bạn đã hoàn thành ${state.correct} phép cộng qua ${state.attempts} lượt thử. Hãy kể lại một cách cộng bạn vừa học!`;
}
$('answer-form').addEventListener('submit',event=>{
  event.preventDefault();if(awaitingNext||state.done)return;
  const field=$('answer'),value=field.valueAsNumber;
  if(!field.reportValidity()||!Number.isInteger(value)){ $('feedback').textContent='Hãy nhập một số nguyên từ 0 đến 19.';return;}
  const question=state.question,previousStep=state.step;state=submitAnswer(state,value);
  if(state.step===previousStep){$('feedback').textContent=`Chưa đúng. Bắt đầu từ ${question.a}, đếm thêm ${question.b} đơn vị. Thử lại nhé!`;field.select();return;}
  awaitingNext=!state.done;render();$('feedback').textContent=`Chính xác! ${question.a} + ${question.b} = ${question.answer}.`;
  field.value='';if(state.done)$('restart').focus();else $('next').focus();
});
$('next').addEventListener('click',()=>{awaitingNext=false;render();$('feedback').textContent='Sẵn sàng cho phép cộng tiếp theo.';$('answer').focus();});
$('restart').addEventListener('click',()=>{state=createGame(7);awaitingNext=false;$('answer').value='';render();$('feedback').textContent='Hành trình mới bắt đầu. Bạn cứ thong thả nhé!';$('answer').focus();});
render();
