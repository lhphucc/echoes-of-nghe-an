'use strict';
const $=id=>document.getElementById(id), a=$('audio'), seek=$('seek'), scroller=$('scroller'), lines=$('lines');
const defaults=data.map(d=>d[0]); let times=defaults.slice(), offset=0, mode='original', active=-2, follow=true, looping=false, loopIndex=-1, switching=false, tapIndex=0, dragging=false, toastTimer, ready=false; let nodes=[];
let curLang='en';
try{const saved=localStorage.getItem('echoes_lang');if(saved==='vi'||saved==='en')curLang=saved;}catch(e){}

const TEXT={
  en:{
    credit:'Ví, Giặm Nghệ Tĩnh · Lyrics by Meritorious Artisan Trần Văn Hồng',
    original:'Original',
    karaoke:'Karaoke',
    karaokeTip:'Instrumental accompaniment',
    intro:'INSTRUMENTAL INTRO',
    interlude:'INTERLUDE',
    outro:'OUTRO',
    options:'Options',
    syncBtn:'Sync lyrics timing',
    saveMp3:'Save karaoke MP3',
    noteOrig:'Switch to Karaoke to practise with instrumental accompaniment.',
    noteKar:'Instrumental accompaniment without lead vocals.',
    play:'Play',
    pause:'Pause',
    playPause:'Play / Pause',
    followTip:'Auto-scroll lyrics',
    fullTip:'Fullscreen',
    backTip:'Back 5 seconds',
    fwdTip:'Forward 5 seconds',
    repeatTip:'Repeat track',
    loopTip:'Loop current line',
    speedTip:'Playback speed',
    muteTip:'Mute',
    volTip:'Volume',
    toastPlayErr:'Audio playback blocked. Press Play again.',
    toastKaraoke:'Karaoke · instrumental accompaniment',
    toastOriginal:'Original field track',
    toastSwitchErr:'Unable to switch track. Press Play again.',
    toastFollowOn:'Auto-scroll enabled',
    toastFollowOff:'Auto-scroll paused',
    toastAudioErr:'Error loading audio',
    toastRepeatOn:'Repeat track enabled',
    toastRepeatOff:'Repeat track disabled',
    toastLoopOn:'Looping current line',
    toastLoopOff:'Line loop disabled',
    toastNoFull:'Fullscreen is not available in this browser view.',
    toastOrder:'Cue time must come after the previous line.',
    toastStartOrig:'Switch back to Original mode first.',
    toastLrcBad:'LRC timestamps are incomplete or out of order.',
    toastLrcOk:'Imported custom cue sheet.',
    resetConfirm:'Restore default cue timestamps from the original rehearsal video?',
    dlgTitle:'Sync lyrics timing',
    dlgDesc:'Default cues come from the original rehearsal video offset by 0.5s. Adjust only if needed, preview lines, or export LRC.',
    startCal:'Sync from start',
    tapNext:'Stamp next line (T)',
    saveLrc:'Export LRC',
    importLrc:'Import LRC',
    resetTimes:'Reset',
    syncAll:'Shift all cues',
    nextPrefix:'Next line: ',
    lastLine:'Reached the final line.',
    btnStamp:'Set cue',
    btnPreview:'Preview',
    cue:'Cue ', close:'Close', seek:'Seek playback', player:'Synchronized lyrics player'
  },
  vi:{
    credit:'Ví, Giặm Nghệ Tĩnh · Soạn lời: Nghệ nhân Ưu tú Trần Văn Hồng',
    original:'Bản gốc',
    karaoke:'Karaoke',
    karaokeTip:'Nhạc đệm không lời',
    intro:'NHẠC DẠO',
    interlude:'NHẠC CHUYỂN KHỔ',
    outro:'NHẠC KẾT',
    options:'Tùy chọn',
    syncBtn:'Căn thời gian lời',
    saveMp3:'Lưu MP3 karaoke',
    noteOrig:'Chuyển sang Karaoke để luyện hát cùng nhạc đệm không lời.',
    noteKar:'Nhạc đệm không lời để luyện hát.',
    play:'Phát',
    pause:'Tạm dừng',
    playPause:'Phát / Dừng',
    followTip:'Tự cuộn lời',
    fullTip:'Toàn màn hình',
    backTip:'Lùi 5 giây',
    fwdTip:'Tiến 5 giây',
    repeatTip:'Lặp bài',
    loopTip:'Lặp câu hiện tại',
    speedTip:'Tốc độ phát',
    muteTip:'Tắt tiếng',
    volTip:'Âm lượng',
    toastPlayErr:'Không phát được âm thanh. Hãy bấm Phát lại.',
    toastKaraoke:'Karaoke · nhạc không lời',
    toastOriginal:'Bản thu gốc',
    toastSwitchErr:'Không thể chuyển bản nhạc. Hãy bấm Phát lại.',
    toastFollowOn:'Đã bật tự cuộn',
    toastFollowOff:'Đã tắt tự cuộn',
    toastAudioErr:'Lỗi mở âm thanh',
    toastRepeatOn:'Lặp toàn bài',
    toastRepeatOff:'Tắt lặp bài',
    toastLoopOn:'Lặp câu đang chọn',
    toastLoopOff:'Tắt lặp câu',
    toastNoFull:'Trình duyệt không hỗ trợ toàn màn hình ở chế độ này.',
    toastOrder:'Mốc phải sau câu trước.',
    toastStartOrig:'Hãy chuyển về bản gốc trước.',
    toastLrcBad:'LRC chưa khớp đủ câu hoặc thứ tự mốc không hợp lệ.',
    toastLrcOk:'Đã nhập mốc lời.',
    resetConfirm:'Khôi phục mốc thời gian lấy từ video gốc?',
    dlgTitle:'Căn thời gian lời',
    dlgDesc:'Mốc mặc định lấy từ video gốc và đã lùi 0,5 giây. Chỉ chỉnh nếu cần. Bấm Nghe để kiểm tra từng câu hoặc xuất LRC để lưu.',
    startCal:'Căn từ đầu',
    tapNext:'Chốt câu tiếp theo (T)',
    saveLrc:'Xuất LRC',
    importLrc:'Nhập LRC',
    resetTimes:'Đặt lại',
    syncAll:'Đồng bộ cả bài',
    nextPrefix:'Câu tiếp theo: ',
    lastLine:'Đã đến câu cuối.',
    btnStamp:'Chốt',
    btnPreview:'Nghe',
    cue:'Mốc câu ', close:'Đóng', seek:'Tua bản nhạc', player:'Trình phát lời bài hát đồng bộ'
  }
};
const tr=k=>(TEXT[curLang]||TEXT.en)[k]||TEXT.en[k]||k;

function applyPlayerLang(lang){
  if(lang!=='en'&&lang!=='vi')return;
  curLang=lang;
  document.documentElement.lang=lang;
  $('songCredit').textContent=tr('credit');
  $('btnOriginal').textContent=tr('original');
  $('btnKaraoke').textContent=tr('karaoke');
  $('btnKaraoke').title=tr('karaokeTip');
  $('extrasSummary').textContent=tr('options');
  $('timingLink').textContent=tr('syncBtn');
  $('downloadKText').textContent=tr('saveMp3');
  $('modeNote').textContent=mode==='karaoke'?tr('noteKar'):tr('noteOrig');
  $('follow').title=tr('followTip');$('follow').setAttribute('aria-label',tr('followTip'));
  $('full').title=tr('fullTip');$('full').setAttribute('aria-label',tr('fullTip'));
  $('back').title=tr('backTip');$('back').setAttribute('aria-label',tr('backTip'));
  $('forward').title=tr('fwdTip');$('forward').setAttribute('aria-label',tr('fwdTip'));
  $('repeat').title=tr('repeatTip');$('repeat').setAttribute('aria-label',tr('repeatTip'));
  $('lineLoop').title=tr('loopTip');$('lineLoop').setAttribute('aria-label',tr('loopTip'));
  $('speed').title=tr('speedTip');$('speed').setAttribute('aria-label',tr('speedTip'));
  $('mute').title=tr('muteTip');$('mute').setAttribute('aria-label',tr('muteTip'));
  $('volume').setAttribute('aria-label',tr('volTip'));
  $('editorTitle').textContent=tr('dlgTitle');
  $('editorDesc').textContent=tr('dlgDesc');
  $('startCal').textContent=tr('startCal');
  $('tapNext').textContent=tr('tapNext');
  $('saveLrc').textContent=tr('saveLrc');
  $('importLrc').textContent=tr('importLrc');
  $('resetTimes').textContent=tr('resetTimes');
  $('syncAllLabel').textContent=tr('syncAll');
  $('closeEdit').setAttribute('aria-label',tr('close'));
  $('seek').setAttribute('aria-label',tr('seek'));
  $('edit').title=tr('syncBtn');$('edit').setAttribute('aria-label',tr('syncBtn'));
  $('panel').setAttribute('aria-label',tr('player'));
  if($('editor').open)renderEditor();
  setPlay();
  update(true);
}

window.addEventListener('message',e=>{
  if(e.data&&e.data.type==='echoes-lang')applyPlayerLang(e.data.lang);
});

const storageKey='bac-ve-tham-que-huong-lyrics-v4-delay-500ms';
try{const s=JSON.parse(localStorage.getItem(storageKey)||'null');if(s&&s.times?.length===data.length&&s.times.every(Number.isFinite)){times=s.times;offset=Number(s.offset)||0}}catch(e){}
function save(){try{localStorage.setItem(storageKey,JSON.stringify({times,offset}))}catch(e){}}
function audioURL(m){return m==='original'?'audio/original.mp3':'audio/karaoke.mp3?v=instrumental-20261217'}
function notify(s){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),2700)}
function fmt(t){t=Math.max(0,Math.floor(Number(t)||0));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')}
function dur(){return Number.isFinite(a.duration)&&a.duration>0?a.duration:240}
function time(i){return Math.max(0,times[i]+offset)}
function end(i){const next=i===data.length-1?dur():time(i+1);const estimated=gapEnds[i];return Math.max(time(i)+.05,Math.min(next,estimated===undefined?next:estimated+offset+(times[i]-defaults[i])))}
function render(){lines.innerHTML='';nodes=[];data.forEach((d,i)=>{if(d.length>2){let g=document.createElement('div');g.className=d[2]?'group':'stanza';g.textContent=d[2];lines.append(g)}let b=document.createElement('button');b.type='button';b.className='lyric';b.dataset.index=i;let s=document.createElement('span');s.className='words';s.textContent=d[1];b.append(s);b.addEventListener('click',()=>{a.currentTime=Math.min(dur(),time(i)+.01);if(looping)loopIndex=i;follow=true;updateFollow();update(true);if(a.paused)play()});lines.append(b);nodes.push(b)});update(true)}
function indexAt(t){let n=-1;for(let i=0;i<data.length;i++)if(t>=time(i))n=i;else break;if(n>=0&&t>=end(n))return -1;return n}
function scrollToLine(i,instant=false){if(i<0||!nodes[i])return;const n=nodes[i];const top=scroller.scrollTop+n.getBoundingClientRect().top-scroller.getBoundingClientRect().top-scroller.clientHeight*.39+n.offsetHeight/2;scroller.scrollTo({top:Math.max(0,top),behavior:instant?'instant':'smooth'})}
function update(force=false){let t=a.currentTime||0;let i=indexAt(t);if(i!==active||force){active=i;nodes.forEach((n,j)=>{n.classList.toggle('current',j===i);n.classList.toggle('past',t>=end(j));if(j===i)n.setAttribute('aria-current','true');else n.removeAttribute('aria-current')});if(follow&&i>=0)scrollToLine(i,force);$('sectionLabel').textContent=i<0?(t<time(0)?tr('intro'):t>=end(data.length-1)?tr('outro'):tr('interlude')):i<4?'VÍ':'GIẶM ĐỨC SƠN'}if(i>=0){const c=colorCurves[i],dt=(t-time(i))*(gapEnds[i]-defaults[i])/Math.max(.05,end(i)-time(i));let k=0;while(k+1<c.length&&c[k+1][0]<=dt)k++;let v=c[k][1];if(k+1<c.length){const n=c[k+1],d=n[0]-c[k][0];if(d>0)v+=(n[1]-v)*Math.max(0,Math.min(1,(dt-c[k][0])/d))}nodes[i].style.setProperty('--fill',(v*100).toFixed(1)+'%');}if(!dragging){seek.max=dur();seek.value=t;seek.style.setProperty('--p',t/dur()*100+'%');$('elapsed').textContent=fmt(t)}$('duration').textContent=fmt(dur());$('editTime').textContent=fmt(t)+' · '+t.toFixed(1)+'s';if(looping&&loopIndex>=0&&!switching&&t>=end(loopIndex)-.035&&!a.paused)a.currentTime=time(loopIndex)}
function tick(){update();requestAnimationFrame(tick)}
function play(){a.play().catch(()=>notify(tr('toastPlayErr')))}
function togglePlay(){if(a.paused)play();else a.pause()}
function setPlay(){let paused=a.paused;$('play').setAttribute('aria-label',paused?tr('play'):tr('pause'));$('play').innerHTML=paused?'<svg viewBox="0 0 24 24"><path d="M8 5v14l12-7z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>';$('editPlay').textContent=paused?tr('play'):tr('pause')}
async function setMode(m){if(m===mode||switching)return;switching=true;let t=a.currentTime,wasPlaying=!a.paused,rate=a.playbackRate,vol=a.volume,muted=a.muted;a.pause();mode=m;document.querySelectorAll('[data-mode]').forEach(b=>{b.classList.toggle('on',b.dataset.mode===m);b.setAttribute('aria-pressed',String(b.dataset.mode===m))});$('modeNote').textContent=m==='karaoke'?tr('noteKar'):tr('noteOrig');try{a.src=audioURL(m);await new Promise((res,rej)=>{if(a.readyState>=1)return res();let done=()=>{a.removeEventListener('error',fail);res()},fail=()=>{a.removeEventListener('loadedmetadata',done);rej(new Error('audio'))};a.addEventListener('loadedmetadata',done,{once:true});a.addEventListener('error',fail,{once:true})});a.currentTime=Math.min(t,dur());a.playbackRate=rate;a.volume=vol;a.muted=muted;if(wasPlaying)await a.play();notify(m==='karaoke'?tr('toastKaraoke'):tr('toastOriginal'))}catch(e){notify(tr('toastSwitchErr'))}finally{switching=false;update(true)}}
function updateFollow(){$('follow').classList.toggle('active',follow);$('follow').setAttribute('aria-pressed',String(follow))}
$('follow').onclick=()=>{follow=!follow;updateFollow();if(follow)scrollToLine(active,true);notify(follow?tr('toastFollowOn'):tr('toastFollowOff'))};
scroller.addEventListener('wheel',()=>{if(follow){follow=false;updateFollow()}},{passive:true});let touchY=0;scroller.addEventListener('touchstart',e=>touchY=e.touches[0].clientY,{passive:true});scroller.addEventListener('touchmove',e=>{if(Math.abs(e.touches[0].clientY-touchY)>12){follow=false;updateFollow()}},{passive:true});
$('play').onclick=togglePlay;$('editPlay').onclick=togglePlay;a.addEventListener('play',setPlay);a.addEventListener('pause',setPlay);a.addEventListener('ended',()=>{setPlay();update(true)});a.addEventListener('error',()=>notify(tr('toastAudioErr')));a.addEventListener('loadedmetadata',()=>{ready=true;update(true)});
$('back').onclick=()=>a.currentTime=Math.max(0,a.currentTime-5);$('forward').onclick=()=>a.currentTime=Math.min(dur(),a.currentTime+5);$('repeat').onclick=()=>{a.loop=!a.loop;$('repeat').classList.toggle('active',a.loop);$('repeat').setAttribute('aria-pressed',String(a.loop));notify(a.loop?tr('toastRepeatOn'):tr('toastRepeatOff'))};$('lineLoop').onclick=()=>{looping=!looping;loopIndex=active>=0?active:0;$('lineLoop').classList.toggle('active',looping);$('lineLoop').setAttribute('aria-pressed',String(looping));if(looping){a.currentTime=time(loopIndex);notify(tr('toastLoopOn'))}else notify(tr('toastLoopOff'))};
seek.addEventListener('input',()=>{dragging=true;a.currentTime=Number(seek.value);$('elapsed').textContent=fmt(seek.value);seek.style.setProperty('--p',Number(seek.value)/dur()*100+'%')});seek.addEventListener('change',()=>{dragging=false;update(true)});seek.addEventListener('pointerup',()=>dragging=false);seek.addEventListener('blur',()=>dragging=false);
$('volume').oninput=()=>{a.volume=Number($('volume').value);a.muted=false;$('volume').style.setProperty('--p',a.volume*100+'%');$('mute').classList.remove('active')};$('mute').onclick=()=>{a.muted=!a.muted;$('mute').classList.toggle('active',a.muted)};$('speed').onchange=()=>a.playbackRate=Number($('speed').value);document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('panel').requestFullscreen()}catch(e){notify(tr('toastNoFull'))}};
function download(url,name){const link=document.createElement('a');link.href=url;link.download=name;document.body.append(link);link.click();link.remove()}
$('downloadK').onclick=()=>download(audioURL('karaoke'),'Bac-ve-tham-que-huong-karaoke.mp3');
function openEdit(){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});tapIndex=Math.max(0,active);renderEditor();$('editor').showModal();focusNext()}
$('edit').onclick=openEdit;$('timingLink').onclick=openEdit;$('closeEdit').onclick=()=>$('editor').close();
function renderEditor(){const e=$('editList');e.innerHTML='';data.forEach((d,i)=>{let r=document.createElement('div');r.className='editline';r.dataset.row=i;if(i===tapIndex)r.classList.add('selected');let input=document.createElement('input');input.type='number';input.step='.1';input.min='0';input.max='240';input.value=times[i].toFixed(2);input.setAttribute('aria-label',tr('cue')+(i+1));input.onchange=()=>{let v=Number(input.value);if(!Number.isFinite(v)){input.value=times[i].toFixed(2);return}let lo=i?times[i-1]+.05:0,hi=i<times.length-1?times[i+1]-.05:dur();times[i]=Math.max(lo,Math.min(hi,v));input.value=times[i].toFixed(2);save();update(true)};let text=document.createElement('span');text.textContent=d[1];if(i===tapIndex)text.className='tag';text.onclick=()=>{a.currentTime=Math.max(0,time(i)-1);tapIndex=i;renderEditor();focusNext()};let b=document.createElement('button');b.textContent=tr('btnStamp');b.onclick=()=>stamp(i);let preview=document.createElement('button');preview.textContent=tr('btnPreview');preview.onclick=()=>{tapIndex=i;a.currentTime=Math.max(0,time(i)-1);renderEditor();focusNext();play()};r.append(input,text,preview,b);e.append(r)});$('offsetVal').textContent=(offset>0?'+':'')+offset.toFixed(1)+'s';$('tapInfo').textContent=tapIndex<data.length?tr('nextPrefix')+data[tapIndex][1]:tr('lastLine')}
function stamp(i){if(i>=data.length)return;const t=Math.max(0,a.currentTime-offset);if(i>0&&t<=times[i-1]){notify(tr('toastOrder'));return}times[i]=Math.min(dur(),t);for(let j=i+1;j<times.length&&times[j]<=times[j-1];j++)times[j]=Math.min(dur(),times[j-1]+.1);tapIndex=i+1;save();renderEditor();focusNext();update(true)}
function focusNext(){const row=$('editList').querySelector('[data-row="'+tapIndex+'"]');if(row)row.scrollIntoView({block:'nearest',behavior:'instant'});}
$('startCal').onclick=()=>{a.pause();if(mode!=='original'){notify(tr('toastStartOrig'));return}a.currentTime=0;offset=0;tapIndex=0;renderEditor();focusNext();play()};
$('tapNext').onclick=()=>stamp(tapIndex);$('editBack').onclick=()=>{a.currentTime=Math.max(0,a.currentTime-2)};$('editNext').onclick=()=>{a.currentTime=Math.min(dur(),a.currentTime+2)};
$('editor').addEventListener('keydown',e=>{if(e.target.matches('input,textarea,select'))return;if(e.key.toLowerCase()==='t'){e.preventDefault();stamp(tapIndex)}else if(e.code==='Space'&&!e.target.matches('button')){e.preventDefault();togglePlay()}else if(e.code==='ArrowLeft'){e.preventDefault();a.currentTime=Math.max(0,a.currentTime-2)}else if(e.code==='ArrowRight'){e.preventDefault();a.currentTime=Math.min(dur(),a.currentTime+2)}});$('minusOffset').onclick=()=>{offset-=.5;save();renderEditor();update(true)};$('plusOffset').onclick=()=>{offset+=.5;save();renderEditor();update(true)};$('resetTimes').onclick=()=>{if(confirm(tr('resetConfirm'))){times=defaults.slice();offset=0;tapIndex=0;save();renderEditor();update(true)}};
function lrcStamp(t){const ms=Math.round(t*100);return '['+String(Math.floor(ms/6000)).padStart(2,'0')+':'+String(Math.floor(ms/100)%60).padStart(2,'0')+'.'+String(ms%100).padStart(2,'0')+']'}
$('saveLrc').onclick=()=>{const txt='[ti:Bác về thăm quê hương]\n[ar:Meritorious Artisan Trần Văn Hồng (lyrics)]\n'+data.map((d,i)=>lrcStamp(time(i))+d[1]).join('\n');const u=URL.createObjectURL(new Blob([txt],{type:'text/plain;charset=utf-8'}));download(u,'Bac-ve-tham-que-huong.lrc');setTimeout(()=>URL.revokeObjectURL(u),1000)};
$('importLrc').onclick=()=>$('lrcFile').click();$('lrcFile').onchange=async e=>{let f=e.target.files[0];if(!f)return;const str=await f.text();const parsed=[...str.matchAll(/^\[(\d+):(\d+(?:\.\d+)?)\](.*)$/gm)].map(m=>({t:Number(m[1])*60+Number(m[2]),line:m[3].trim()}));const norm=s=>s.normalize('NFC').trim().replace(/[.,…]/g,'').replace(/\s+/g,' ').toLowerCase();let vals=data.map(d=>parsed.find(p=>norm(p.line)===norm(d[1]))?.t);if(vals.some(v=>!Number.isFinite(v))||vals.some((v,i)=>i&&v<=vals[i-1])){notify(tr('toastLrcBad'));return}times=vals;offset=0;save();renderEditor();update(true);notify(tr('toastLrcOk'));e.target.value=''};
window.addEventListener('keydown',e=>{if(e.target.matches('input,select,button,textarea,summary')||$('editor').open||!$('panel').contains(document.activeElement))return;if(e.code==='Space'){e.preventDefault();togglePlay()}else if(e.code==='ArrowLeft'){e.preventDefault();a.currentTime=Math.max(0,a.currentTime-5)}else if(e.code==='ArrowRight'){e.preventDefault();a.currentTime=Math.min(dur(),a.currentTime+5)}else if(e.key.toLowerCase()==='k')setMode(mode==='original'?'karaoke':'original')});
a.src=audioURL('original');a.volume=.85;$('volume').style.setProperty('--p','85%');render();applyPlayerLang(curLang);tick();
