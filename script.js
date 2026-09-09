// === COVER PAGE ===
function enterDiary() {
  document.getElementById('coverPage').classList.add('fade-out');
  setTimeout(() => {
    document.getElementById('coverPage').style.display = 'none';
    document.getElementById('mainContent').style.display = 'block';
    createFallingOranges(6);
  }, 600);
}

// === Diary Storage ===
let entries = JSON.parse(localStorage.getItem('orangeDiaryEntries') || '[]');
let editingIndex = -1;

// === Format Date ===
function formatDate(dateObj) {
  const opts = { weekday:'long', year:'numeric', month:'long', day:'numeric', hour:'2-digit', minute:'2-digit' };
  return dateObj.toLocaleDateString('en-US', opts);
}

// === Render All Entries in Orange Fruit Shapes ===
function renderEntries() {
  const container = document.getElementById('entriesContainer');
  container.innerHTML = '';
  entries.forEach((entry, idx) => {
    const pad = document.createElement('div');
    pad.className = 'orange-pad';
    pad.onclick = () => openEntry(idx);
    pad.innerHTML = `
      <span class="pad-label">${entry.title || '🍊 Untitled'}</span>
      <span class="pad-date">${entry.date}</span>
      <p class="pad-preview">${entry.text.substring(0, 55)}${entry.text.length>55?'...':''}</p>
    `;
    container.appendChild(pad);
  });
}

// === Create New Entry ===
function createNewEntry() {
  editingIndex = -1;
  document.getElementById('entryDate').textContent = '📅 ' + formatDate(new Date());
  document.getElementById('entryTitle').value = '';
  document.getElementById('diaryText').value = '';
  createFallingOranges(5);
  document.getElementById('diaryBackdrop').classList.add('show');
}

// === Open Existing Entry ===
function openEntry(idx) {
  editingIndex = idx;
  const entry = entries[idx];
  document.getElementById('entryDate').textContent = '📅 ' + entry.date;
  document.getElementById('entryTitle').value = entry.title || '';
  document.getElementById('diaryText').value = entry.text || '';
  createFallingOranges(5);
  document.getElementById('diaryBackdrop').classList.add('show');
}

// === Save Entry ===
function saveEntry() {
  const title = document.getElementById('entryTitle').value.trim() || '🍊 Untitled';
  const text = document.getElementById('diaryText').value;
  const dateStr = document.getElementById('entryDate').textContent.replace('📅 ', '');
  if(editingIndex === -1) {
    entries.unshift({ title, text, date: dateStr });
  } else {
    entries[editingIndex] = { title, text, date: dateStr };
  }
  localStorage.setItem('orangeDiaryEntries', JSON.stringify(entries));
  renderEntries();
  closeModal('diaryBackdrop');
  alert('🧡 Saved! Pagsure oi, mugna nasad ni siya, charrizz hehe :)');
}

// === Delete Entry ===
function deleteEntry() {
  if(editingIndex === -1) { closeModal('diaryBackdrop'); return; }
  if(confirm('🍊 Sure ka? Sayang neng :(')) {
    entries.splice(editingIndex, 1);
    localStorage.setItem('orangeDiaryEntries', JSON.stringify(entries));
    renderEntries();
    closeModal('diaryBackdrop');
  }
}

// === Close Modal ===
function closeModal(id) {
  document.getElementById(id).classList.remove('show');
}

// === Emoji Button Click ===
document.querySelectorAll('.orange-emoji-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const emoji = btn.dataset.emoji;
    const ta = document.getElementById('diaryText');
    ta.value += emoji + ' ';
    ta.focus();
  });
});

// === Click Backdrop to Close ===
document.getElementById('diaryBackdrop').addEventListener('click', e => {
  if(e.target.id === 'diaryBackdrop') closeModal('diaryBackdrop');
});
document.getElementById('photoBackdrop').addEventListener('click', e => {
  if(e.target.id === 'photoBackdrop') closeModal('photoBackdrop');
});

// === Photo Gallery Logic ===
const photoInput = document.getElementById('photoInput');
const basket = document.getElementById('photoBasket');
const addBtn = basket.querySelector('.add-photo-btn');
let savedPhotos = JSON.parse(localStorage.getItem('orangePhotos') || '[]');
savedPhotos.forEach(src => addPhotoToBasket(src));

photoInput.addEventListener('change', e => {
  const file = e.target.files[0];
  if(!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    const src = ev.target.result;
    savedPhotos.push(src);
    localStorage.setItem('orangePhotos', JSON.stringify(savedPhotos));
    addPhotoToBasket(src);
  };
  reader.readAsDataURL(file);
});

addBtn.addEventListener('click', () => photoInput.click());

function addPhotoToBasket(src) {
  const wrap = document.createElement('div');
  wrap.className = 'orange-photo';
  wrap.innerHTML = `<img src="${src}" alt="Memory">`;
  wrap.onclick = () => {
    document.getElementById('previewImg').src = src;
    createFallingOranges(4);
    document.getElementById('photoBackdrop').classList.add('show');
  };
  basket.insertBefore(wrap, addBtn);
}

// === Load Entries on Start ===
renderEntries();
