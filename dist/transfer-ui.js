function showFileRecovery(){
  document.getElementById('transfer').hidden=location.hash!=='#transfer';
}
showFileRecovery();
window.addEventListener('hashchange',showFileRecovery);
const transferNote = document.getElementById('transfer-note');
const restoreButton = document.getElementById('restore-progress');
const undoButton = document.getElementById('undo-progress');
const picker = document.getElementById('backup-file');
let preview;
let previewVersion = 0;

function describeBackup(file) {
  const entries = Object.entries(file.records);
  const legacy = file.records['fieldwork-cele-v1'];
  const readings = entries.filter(([key])=>key.startsWith('fieldwork.learn.v1.read.')).length;
  const checks = entries.filter(([key])=>key.startsWith('fieldwork.learn.v1.first.')).length;
  const cards=entries.filter(([key])=>key.startsWith('fieldwork.learn.v1.card.')).length;
  const notes=entries.filter(([key,value])=>key.startsWith('fieldwork.learn.v1.note.') && value).length;
  const mocks=file.records['fieldwork.learn.v1.mockRuns']||[];
  const revision=file.records['fieldwork.learn.v1.revisionSession'];
  const pins=entries.filter(([k,v])=>v===true && k.startsWith('fieldwork.learn.v1.pin.')).length;
  return mocks.length+' mock papers, '+cards+' rated or scheduled formulas, '+pins+' priority formulas, '+notes+' notebook notes, '+readings+' reviewed lessons, '+(checks+Object.keys(legacy?.first || {}).length)+' first answers and '+Object.keys(legacy?.daily || {}).length+' completed daily quizzes'+(revision?' · Final revision: '+revision.answers.length+'/4 answered':'');
}
document.getElementById('export-progress').onclick = () => {
  try {
    const file = progressStore.validate(progressStore.snapshot());
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([JSON.stringify(file)],{type:'application/json'}));
    link.download = 'fieldwork-progress-'+file.exportedAt.replace(/[:.]/g,'-')+'.json';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    transferNote.textContent = 'Backup prepared with '+describeBackup(file)+'.';
  } catch {transferNote.textContent = 'Could not export the saved record. Check browser storage access.';}
};
picker.onchange = async () => {
  const version = ++previewVersion;
  preview = null;
  restoreButton.disabled = true;
  const file = picker.files[0];
  transferNote.textContent = '';
  if (!file) return;
  try {
    if (file.size>8*1024*1024) throw Error('Backup exceeds 8 MB.');
    const backup = progressStore.validate(JSON.parse(await file.text()));
    if (version!==previewVersion) return;
    preview = backup;
    transferNote.textContent = 'Backup from '+new Date(backup.exportedAt).toLocaleString()+' contains '+describeBackup(backup)+'. This browser currently has '+describeBackup(progressStore.snapshot())+'. Restore replaces its record. You can undo the restore.';
    restoreButton.disabled = false;
  } catch(error) { if (version===previewVersion) transferNote.textContent='Cannot import this file. '+error.message; }
};
restoreButton.onclick = () => {
  if (!preview) return;
  try {progressStore.restore(preview);location.replace('#transfer');location.reload();}
  catch {transferNote.textContent='Restore could not finish. Your existing progress is still active. Check available browser storage.';}
};
try {undoButton.hidden = progressStore.pointers().previous===null;} catch {undoButton.hidden=true;}
undoButton.onclick = () => {
  if (!confirm('Return to the study record from before the last restore? Export first to keep subsequent study on this device.')) return;
  try {progressStore.undo();location.reload();} catch {transferNote.textContent='Unable to switch back to the previous record.';}
};

