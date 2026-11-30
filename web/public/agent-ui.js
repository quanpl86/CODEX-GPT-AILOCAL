export function mountAgentUI(submit){
 const panel=document.createElement('section');panel.className='panel';
 const title=document.createElement('h2');title.textContent='AI Local · Agent công cụ';
 const help=document.createElement('p');help.textContent='Dùng dự án và yêu cầu đang chọn. Cấp riêng các quyền cần thiết; tối đa 6 bước. Browser mở Chrome riêng và chỉ truy cập preview của dự án. MCP hiện chỉ đọc trạng thái, chưa sửa scene.';
 const group=document.createElement('fieldset'),legend=document.createElement('legend');legend.textContent='Công cụ được phép trong lượt này';group.append(legend);
 const controls=[];
 for(const [value,label] of [['files','Đọc file trong phạm vi đã nhập'],['blockbench','Đọc trạng thái Blockbench'],['blender','Đọc trạng thái Blender'],['browser','Kiểm tra preview trên Chrome riêng']]){
  const row=document.createElement('label');row.className='check';const input=document.createElement('input');input.type='checkbox';input.value=value;input.name='agent-capability';row.append(input,document.createTextNode(label));group.append(row);controls.push(input);
 }
 const button=document.createElement('button');button.type='button';button.id='run-local-agent';button.textContent='Chạy Local Agent với quyền đã chọn';
 button.onclick=()=>{
  const message=document.getElementById('message');if(!message.reportValidity())return;
  submit({action:'agent',project:document.getElementById('project').value,agent:'local',message:message.value,capabilities:controls.filter(c=>c.checked).map(c=>c.value),files:document.getElementById('allowed-files').value.split(/\r?\n/).map(v=>v.trim()).filter(Boolean)});
 };
 panel.append(title,help,group,button);document.getElementById('chat').append(panel);
}
