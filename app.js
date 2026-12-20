const ADMIN_USER = 'ulla newanakc';
const ADMIN_PASS = 'newanakc75';

const DEFAULT_DATA = {
    pengaturan: {
        id: 1,
        sambutan: 'Mencetak generasi emas Kabupaten Puncak Jaya yang beriman, cerdas, terampil, dan cinta tanah air dari pegunungan Distrik Wuyuneri, Papua Tengah.',
        visi: '"Terwujudnya Peserta Didik SD Inpres Wuyuneri yang Beriman, Bertaqwa, Cerdas, Terampil, Mandiri, dan Berwawasan Budaya Papua Tengah."',
        misi: 'Menyelenggarakan pembelajaran yang aktif, kreatif, efektif, dan menyenangkan.\nMenanamkan nilai keimanan, disiplin, dan budi pekerti luhur sejak dini.\nMeningkatkan kemampuan literasi dan numerasi seluruh peserta didik.\nMelestarikan seni, budaya, dan kearifan lokal masyarakat Puncak Jaya.',
        siswa: 186,
        kelas: 6,
        akreditasi: 'B'
    },
    berita: [
        { id: 1, judul: 'Pelaksanaan Upacara Bendera & Semangat Awal Semester', tanggal: '2026-07-14', isi: 'Seluruh siswa dan dewan guru SD Inpres Wuyuneri mengikuti upacara bendera hari Senin dengan penuh khidmat.' },
        { id: 2, judul: 'Pendaftaran Peserta Didik Baru (PPDB) Telah Dibuka', tanggal: '2026-06-20', isi: 'SD Inpres Wuyuneri mengundang orang tua di Distrik Wuyuneri dan sekitarnya untuk mendaftarkan putra-putrinya pada tahun ajaran baru.' },
        { id: 3, judul: 'Kegiatan Senam Pagi & Kebersihan Lingkungan Sekolah', tanggal: '2026-05-12', isi: 'Setiap hari Jumat, warga sekolah melaksanakan Jumat Bersih dan senam bersama guna menjaga kesehatan lingkungan belajar.' }
    ],
    guru: [
        { id: 1, nama: 'Kepala Sekolah', jabatan: 'Kepala Sekolah', foto: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=85' },
        { id: 2, nama: 'Ulla Newanakc', jabatan: 'Operator / Tata Usaha', foto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=85' },
        { id: 3, nama: 'Guru Kelas 1', jabatan: 'Wali Kelas I', foto: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=500&q=85' },
        { id: 4, nama: 'Guru Kelas 2', jabatan: 'Wali Kelas II', foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=85' },
        { id: 5, nama: 'Guru Kelas 3', jabatan: 'Wali Kelas III', foto: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=500&q=85' },
        { id: 6, nama: 'Guru Kelas 4', jabatan: 'Wali Kelas IV', foto: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=500&q=85' },
        { id: 7, nama: 'Guru Kelas 5', jabatan: 'Wali Kelas V', foto: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=85' },
        { id: 8, nama: 'Guru Kelas 6', jabatan: 'Wali Kelas VI', foto: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=500&q=85' }
    ],
    galeri: [
        { id: 1, judul: 'Kegiatan Belajar Mengajar', deskripsi: 'Suasana pembelajaran aktif di ruang kelas.', foto: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=85' },
        { id: 2, judul: 'Upacara Bendera', deskripsi: 'Upacara rutin dan pembinaan karakter siswa.', foto: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=85' },
        { id: 3, judul: 'Pramuka & Ekstrakurikuler', deskripsi: 'Pembinaan kebersamaan, disiplin, dan kepemimpinan.', foto: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85' }
    ]
};

const state = {
    pengaturan: {}, berita: [], guru: [], galeri: [], isAdminLoggedIn: false,
    supabaseClient: null, useSupabase: false
};

function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.remove('hidden');
    setTimeout(() => el.classList.add('hidden'), 3200);
}

function navigateTo(sectionId) {
    document.querySelectorAll('.tab-section').forEach(section => section.classList.remove('active'));
    const target = document.getElementById(`section-${sectionId}`);
    if (target) target.classList.add('active');
    document.querySelectorAll('.nav-link').forEach(button =>
        button.classList.toggle('active', button.dataset.nav === sectionId));
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMobileMenu() {
    document.getElementById('mobile-menu')?.classList.toggle('hidden');
}

function closeModal(id) {
    document.getElementById(id)?.classList.add('hidden');
}

function openPPDBModal() {
    document.getElementById('modal-ppdb')?.classList.remove('hidden');
}

function initSupabase() {
    const url = window.SITE_SUPABASE_URL || localStorage.getItem('sdiw_sb_url') || '';
    const key = window.SITE_SUPABASE_ANON_KEY || localStorage.getItem('sdiw_sb_key') || '';
    const urlInput = document.getElementById('sb-url');
    const keyInput = document.getElementById('sb-key');
    if (urlInput) urlInput.value = url;
    if (keyInput) keyInput.value = key;

    if (url && key && window.supabase) {
        try {
            state.supabaseClient = window.supabase.createClient(url, key);
            state.useSupabase = true;
        } catch (error) {
            state.supabaseClient = null;
            state.useSupabase = false;
        }
    } else {
        state.supabaseClient = null;
        state.useSupabase = false;
    }
    updateDbBadge();
}

function updateDbBadge() {
    const badge = document.getElementById('footer-db-status');
    const adminBadge = document.getElementById('admin-mode-badge');
    if (!badge) return;
    if (state.useSupabase) {
        badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-emerald-400"></span> Terhubung: Supabase';
        badge.className = 'inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 text-xs font-semibold text-emerald-300';
        if (adminBadge) adminBadge.textContent = 'Mode: Database Supabase (Online)';
    } else {
        badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-emas-400"></span> Mode Lokal / Demo';
        badge.className = 'inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs font-semibold text-emas-400';
        if (adminBadge) adminBadge.textContent = 'Mode: Lokal / Demo (localStorage)';
    }
}

function loadLocalData() {
    const saved = localStorage.getItem('sdiw_local_data');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            state.pengaturan = parsed.pengaturan || { ...DEFAULT_DATA.pengaturan };
            state.berita = parsed.berita || [...DEFAULT_DATA.berita];
            state.guru = parsed.guru || [...DEFAULT_DATA.guru];
            state.galeri = parsed.galeri || [...DEFAULT_DATA.galeri];
            return;
        } catch (error) { }
    }
    state.pengaturan = { ...DEFAULT_DATA.pengaturan };
    state.berita = [...DEFAULT_DATA.berita];
    state.guru = [...DEFAULT_DATA.guru];
    state.galeri = [...DEFAULT_DATA.galeri];
}

function persistLocalData() {
    localStorage.setItem('sdiw_local_data', JSON.stringify({
        pengaturan: state.pengaturan, berita: state.berita, guru: state.guru, galeri: state.galeri
    }));
}

async function loadAllData() {
    if (state.useSupabase && state.supabaseClient) {
        try {
            const [berita, guru, galeri, pengaturan] = await Promise.all([
                state.supabaseClient.from('berita').select('*').order('tanggal', { ascending: false }),
                state.supabaseClient.from('guru').select('*').order('id', { ascending: true }),
                state.supabaseClient.from('galeri').select('*').order('id', { ascending: false }),
                state.supabaseClient.from('pengaturan').select('*').eq('id', 1).maybeSingle()
            ]);
            if (!berita.error) state.berita = berita.data || [];
            if (!guru.error) state.guru = guru.data || [];
            if (!galeri.error) state.galeri = galeri.data || [];
            state.pengaturan = !pengaturan.error && pengaturan.data
                ? pengaturan.data : { ...DEFAULT_DATA.pengaturan };
        } catch (error) { loadLocalData(); }
    } else { loadLocalData(); }
    renderAll();
}

function renderAll() {
    const p = state.pengaturan;
    setText('home-sambutan', p.sambutan);
    setText('home-visi', p.visi);
    setText('profil-visi', p.visi);
    setText('stat-siswa', p.siswa);
    setText('stat-guru', state.guru.length);
    setText('stat-kelas', p.kelas);
    setText('stat-akreditasi', p.akreditasi);
    setText('profil-akreditasi', p.akreditasi);

    const misi = (p.misi || '').split('\n').filter(Boolean);
    const misiHtml = misi.map(item => `<li class="flex gap-2.5"><i class="fa-solid fa-circle-check text-merah-600 mt-1"></i><span>${escapeText(item)}</span></li>`).join('');
    const homeMisi = document.getElementById('home-misi-list');
    const profilMisi = document.getElementById('profil-misi-list');
    if (homeMisi) homeMisi.innerHTML = misiHtml;
    if (profilMisi) profilMisi.innerHTML = misiHtml;

    renderNews();
    renderTeachers();
    renderGallery();
    if (state.isAdminLoggedIn) renderAdminLists();
}

function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value ?? '';
}

function escapeText(value) {
    return window.siteHelpers?.escapeHtml(value) ?? String(value ?? '');
}

function newsCard(b) {
    return `<article class="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between hover:shadow-md transition">
        <div><span class="inline-block px-2.5 py-1 rounded-full bg-merah-600/10 text-merah-600 text-[11px] font-bold mb-3"><i class="fa-regular fa-calendar mr-1"></i>${escapeText(b.tanggal)}</span>
        <h3 class="text-lg font-bold text-navy-900 leading-snug mb-2">${escapeText(b.judul)}</h3>
        <p class="text-sm text-slate-600 line-clamp-3">${escapeText(b.isi)}</p></div>
        <button onclick="openBeritaDetail(${b.id})" class="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-merah-600 hover:text-navy-900">Baca Selengkapnya <i class="fa-solid fa-arrow-right"></i></button>
    </article>`;
}

function renderNews() {
    const empty = '<p class="text-sm text-slate-500 col-span-full text-center py-6">Belum ada berita atau pengumuman.</p>';
    document.getElementById('all-berita-grid').innerHTML = state.berita.map(newsCard).join('') || empty;
    document.getElementById('home-berita-grid').innerHTML = state.berita.slice(0, 3).map(newsCard).join('') || empty;
}

function renderTeachers() {
    document.getElementById('akademik-guru-grid').innerHTML = state.guru.map(g => {
        const photo = isValidPhotoUrl(g.foto)
            ? `<img src="${escapeText(g.foto)}" alt="Foto ${escapeText(g.nama)}" class="w-full h-52 object-cover object-top" onerror="this.src='https://placehold.co/500x520/0B1F3A/FBBF24?text=Foto+Guru'">`
            : `<div class="w-full h-52 bg-navy-900 text-emas-400 flex items-center justify-center text-5xl"><i class="fa-solid fa-user-tie"></i></div>`;
        return `<div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:border-navy-900 transition">
            ${photo}
            <div class="p-5 text-center"><h4 class="font-bold text-navy-900 text-sm">${escapeText(g.nama)}</h4><p class="text-xs font-medium text-merah-600 mt-1">${escapeText(g.jabatan)}</p></div>
        </div>`;
    }).join('');
}

function renderGallery() {
    const container = document.getElementById('galeri-kegiatan');
    if (!container) return;
    container.innerHTML = state.galeri.map(item => `
        <div class="group relative rounded-2xl overflow-hidden shadow-md bg-white">
            <img src="${escapeText(item.foto)}" alt="${escapeText(item.judul)}"
                class="w-full h-56 object-cover group-hover:scale-105 transition duration-300"
                onerror="this.src='https://placehold.co/900x560/0B1F3A/FBBF24?text=Foto+Kegiatan'">
            <div class="p-4"><h4 class="font-bold text-navy-900 text-sm">${escapeText(item.judul)}</h4>
            <p class="text-xs text-slate-500 mt-1">${escapeText(item.deskripsi || '')}</p></div>
        </div>`).join('') || '<p class="text-sm text-slate-500 col-span-full text-center py-6">Belum ada foto kegiatan.</p>';
}

function isValidPhotoUrl(value) {
    if (!value) return false;
    try {
        const url = new URL(value);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (error) { return false; }
}

function openBeritaDetail(id) {
    const berita = state.berita.find(item => item.id == id);
    if (!berita) return;
    setText('mb-tanggal', berita.tanggal);
    setText('mb-judul', berita.judul);
    setText('mb-isi', berita.isi);
    document.getElementById('modal-berita')?.classList.remove('hidden');
}

function handleGuestbookSubmit(event) {
    event.preventDefault();
    showToast('Terima kasih! Pesan Anda telah dikirim ke SD Inpres Wuyuneri.');
    event.target.reset();
}

function openAdminAction() {
    if (state.isAdminLoggedIn) {
        renderAdminLists(); fillProfilForm();
        document.getElementById('modal-admin')?.classList.remove('hidden');
    } else {
        document.getElementById('login-error')?.classList.add('hidden');
        document.getElementById('modal-login')?.classList.remove('hidden');
    }
}

function handleAdminLogin(event) {
    event.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    if (username === ADMIN_USER && password === ADMIN_PASS) {
        state.isAdminLoggedIn = true;
        setText('nav-admin-label', 'Dashboard');
        closeModal('modal-login'); renderAdminLists(); fillProfilForm();
        document.getElementById('modal-admin')?.classList.remove('hidden');
        showToast('Selamat datang di Dashboard Admin!');
        event.target.reset();
    } else {
        const error = document.getElementById('login-error');
        if (error) { error.textContent = 'Username atau password salah.'; error.classList.remove('hidden'); }
    }
}

function handleAdminLogout() {
    state.isAdminLoggedIn = false;
    setText('nav-admin-label', 'Admin');
    closeModal('modal-admin');
    showToast('Anda telah keluar dari mode Admin.');
}

function switchAdminTab(tab) {
    document.querySelectorAll('.admin-tab-content').forEach(el => el.classList.add('hidden'));
    document.getElementById(`atab-${tab}`)?.classList.remove('hidden');
    document.querySelectorAll('.admin-tab-btn').forEach(button => {
        const active = button.dataset.atab === tab;
        button.classList.toggle('border-navy-900', active);
        button.classList.toggle('text-navy-900', active);
        button.classList.toggle('border-transparent', !active);
        button.classList.toggle('text-slate-500', !active);
    });
}

function renderAdminLists() {
    document.getElementById('admin-berita-list').innerHTML = state.berita.map(b => `<div class="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between gap-3"><div><div class="text-xs text-merah-600 font-bold">${escapeText(b.tanggal)}</div><div class="font-bold text-navy-900 text-sm">${escapeText(b.judul)}</div></div><div class="flex gap-2"><button onclick="editBerita(${b.id})" class="px-3 py-1.5 rounded-lg bg-amber-100 text-amber-800 text-xs font-bold">Edit</button><button onclick="deleteBerita(${b.id})" class="px-3 py-1.5 rounded-lg bg-red-100 text-red-700 text-xs font-bold">Hapus</button></div></div>`).join('');
    document.getElementById('admin-guru-list').innerHTML = state.guru.map(g => {
        const photo = isValidPhotoUrl(g.foto)
            ? `<img src="${escapeText(g.foto)}" alt="" class="w-12 h-12 rounded-lg object-cover object-top" onerror="this.src='https://placehold.co/96x96/0B1F3A/FBBF24?text=Guru'">`
            : `<div class="w-12 h-12 rounded-lg bg-navy-900 text-emas-400 flex items-center justify-center"><i class="fa-solid fa-user-tie"></i></div>`;
        return `<div class="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between"><div class="flex items-center gap-3">${photo}<div><div class="font-bold text-navy-900 text-sm">${escapeText(g.nama)}</div><div class="text-xs text-slate-500">${escapeText(g.jabatan)}</div></div></div><button onclick="deleteGuru(${g.id})" class="px-3 py-1.5 rounded-lg bg-red-100 text-red-700 text-xs font-bold">Hapus</button></div>`;
    }).join('');
    const galeriList = document.getElementById('admin-galeri-list');
    if (galeriList) {
        galeriList.innerHTML = state.galeri.map(item => `
            <div class="bg-white p-3 rounded-xl border border-slate-200 flex items-center gap-3">
                <img src="${escapeText(item.foto)}" alt="" class="w-20 h-16 rounded-lg object-cover"
                    onerror="this.src='https://placehold.co/160x128/0B1F3A/FBBF24?text=Foto'">
                <div class="flex-grow min-w-0"><div class="font-bold text-navy-900 text-sm truncate">${escapeText(item.judul)}</div>
                <div class="text-xs text-slate-500 line-clamp-2">${escapeText(item.deskripsi || '')}</div></div>
                <button onclick="deleteGaleri(${item.id})" class="px-3 py-1.5 rounded-lg bg-red-100 text-red-700 text-xs font-bold flex-shrink-0">Hapus</button>
            </div>`).join('') || '<p class="text-sm text-slate-500">Belum ada foto kegiatan.</p>';
    }
}

async function saveBerita(event) {
    event.preventDefault();
    const id = document.getElementById('edit-berita-id').value;
    const payload = { judul: document.getElementById('b-judul').value.trim(), tanggal: document.getElementById('b-tanggal').value, isi: document.getElementById('b-isi').value.trim() };
    if (state.useSupabase && state.supabaseClient) {
        if (id) await state.supabaseClient.from('berita').update(payload).eq('id', id);
        else await state.supabaseClient.from('berita').insert([payload]);
        await loadAllData();
    } else {
        if (id) { const index = state.berita.findIndex(item => item.id == id); if (index !== -1) state.berita[index] = { ...state.berita[index], ...payload }; }
        else state.berita.unshift({ id: Date.now(), ...payload });
        persistLocalData(); renderAll();
    }
    resetBeritaForm(); showToast('Berita berhasil disimpan.');
}

function editBerita(id) {
    const b = state.berita.find(item => item.id == id); if (!b) return;
    document.getElementById('edit-berita-id').value = b.id;
    document.getElementById('b-judul').value = b.judul;
    document.getElementById('b-tanggal').value = b.tanggal;
    document.getElementById('b-isi').value = b.isi;
    document.getElementById('form-berita-title').textContent = 'Edit Berita / Pengumuman';
    document.getElementById('btn-cancel-berita').classList.remove('hidden');
}

function resetBeritaForm() {
    document.getElementById('edit-berita-id').value = '';
    document.getElementById('b-judul').value = '';
    document.getElementById('b-tanggal').value = new Date().toISOString().split('T')[0];
    document.getElementById('b-isi').value = '';
    document.getElementById('form-berita-title').textContent = 'Tambah Berita / Pengumuman Baru';
    document.getElementById('btn-cancel-berita').classList.add('hidden');
}

async function deleteBerita(id) {
    if (state.useSupabase && state.supabaseClient) { await state.supabaseClient.from('berita').delete().eq('id', id); await loadAllData(); }
    else { state.berita = state.berita.filter(item => item.id != id); persistLocalData(); renderAll(); }
    showToast('Berita telah dihapus.');
}

async function saveGuru(event) {
    event.preventDefault();
    const nama = document.getElementById('g-nama').value.trim();
    const jabatan = document.getElementById('g-jabatan').value.trim();
    const file = document.getElementById('g-foto').files[0];

    try {
        let foto = '';
        if (state.useSupabase && state.supabaseClient) {
            if (!file) throw new Error('Pilih foto guru terlebih dahulu.');
            const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, '-');
            const path = `guru/${Date.now()}-${safeName}`;
            const upload = await state.supabaseClient.storage.from('guru').upload(path, file, {
                cacheControl: '3600', upsert: false
            });
            if (upload.error) throw upload.error;
            foto = state.supabaseClient.storage.from('guru').getPublicUrl(path).data.publicUrl;
            const result = await state.supabaseClient.from('guru').insert([{ nama, jabatan, foto }]);
            if (result.error) throw result.error;
            await loadAllData();
        } else {
            foto = await readImageFile(file);
            state.guru.push({ id: Date.now(), nama, jabatan, foto });
            persistLocalData();
            renderAll();
        }
        event.target.reset();
        showToast('Foto dan data guru berhasil ditambahkan.');
    } catch (error) {
        showToast(error.message || 'Foto guru gagal disimpan.');
    }
}

async function deleteGuru(id) {
    if (state.useSupabase && state.supabaseClient) {
        const item = state.guru.find(entry => entry.id == id);
        if (item?.foto) {
            const marker = '/storage/v1/object/public/guru/';
            const index = item.foto.indexOf(marker);
            if (index !== -1) {
                const path = item.foto.substring(index + marker.length);
                await state.supabaseClient.storage.from('guru').remove([path]);
            }
        }
        await state.supabaseClient.from('guru').delete().eq('id', id);
        await loadAllData();
    } else {
        state.guru = state.guru.filter(item => item.id != id);
        persistLocalData(); renderAll();
    }
    showToast('Data dan foto guru dihapus.');
}

function fillProfilForm() {
    const p = state.pengaturan;
    document.getElementById('p-sambutan').value = p.sambutan || '';
    document.getElementById('p-visi').value = p.visi || '';
    document.getElementById('p-misi').value = p.misi || '';
    document.getElementById('p-siswa').value = p.siswa || 0;
    document.getElementById('p-kelas').value = p.kelas || 6;
    document.getElementById('p-akreditasi').value = p.akreditasi || 'B';
}

async function savePengaturan(event) {
    event.preventDefault();
    const payload = { id: 1, sambutan: document.getElementById('p-sambutan').value.trim(), visi: document.getElementById('p-visi').value.trim(), misi: document.getElementById('p-misi').value.trim(), siswa: parseInt(document.getElementById('p-siswa').value) || 0, kelas: parseInt(document.getElementById('p-kelas').value) || 6, akreditasi: document.getElementById('p-akreditasi').value.trim() || 'B' };
    if (state.useSupabase && state.supabaseClient) { await state.supabaseClient.from('pengaturan').upsert(payload); await loadAllData(); }
    else { state.pengaturan = payload; persistLocalData(); renderAll(); }
    showToast('Profil & statistik berhasil diperbarui.');
}

async function saveSupabaseConfig() {
    const url = document.getElementById('sb-url').value.trim();
    const key = document.getElementById('sb-key').value.trim();
    localStorage.setItem('sdiw_sb_url', url); localStorage.setItem('sdiw_sb_key', key);
    initSupabase(); await loadAllData();
    showToast(state.useSupabase ? 'Terhubung ke Supabase!' : 'Mode Lokal diaktifkan.');
}

async function clearSupabaseConfig() {
    localStorage.removeItem('sdiw_sb_url'); localStorage.removeItem('sdiw_sb_key');
    document.getElementById('sb-url').value = ''; document.getElementById('sb-key').value = '';
    initSupabase(); await loadAllData(); showToast('Kembali ke mode lokal.');
}

function copySQL() {
    const text = document.getElementById('sql-script')?.textContent || '';
    navigator.clipboard?.writeText(text).then(() => showToast('Skrip SQL berhasil disalin!'));
}

function readImageFile(file) {
    return new Promise((resolve, reject) => {
        if (!file) return reject(new Error('Pilih foto kegiatan terlebih dahulu.'));
        if (!file.type.startsWith('image/')) return reject(new Error('File harus berupa gambar.'));
        if (file.size > 4 * 1024 * 1024) return reject(new Error('Ukuran foto maksimal 4 MB.'));
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Foto gagal dibaca.'));
        reader.readAsDataURL(file);
    });
}

async function saveGaleri(event) {
    event.preventDefault();
    const judul = document.getElementById('gl-judul').value.trim();
    const deskripsi = document.getElementById('gl-deskripsi').value.trim();
    const file = document.getElementById('gl-foto').files[0];

    try {
        let foto = '';
        if (state.useSupabase && state.supabaseClient) {
            if (!file) throw new Error('Pilih foto kegiatan terlebih dahulu.');
            const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, '-');
            const path = `kegiatan/${Date.now()}-${safeName}`;
            const upload = await state.supabaseClient.storage.from('galeri').upload(path, file, {
                cacheControl: '3600', upsert: false
            });
            if (upload.error) throw upload.error;
            foto = state.supabaseClient.storage.from('galeri').getPublicUrl(path).data.publicUrl;
            const result = await state.supabaseClient.from('galeri').insert([{ judul, deskripsi, foto }]);
            if (result.error) throw result.error;
            await loadAllData();
        } else {
            foto = await readImageFile(file);
            state.galeri.unshift({ id: Date.now(), judul, deskripsi, foto });
            persistLocalData();
            renderAll();
        }
        event.target.reset();
        showToast('Foto kegiatan berhasil ditambahkan.');
    } catch (error) {
        showToast(error.message || 'Foto kegiatan gagal disimpan.');
    }
}

async function deleteGaleri(id) {
    if (state.useSupabase && state.supabaseClient) {
        const item = state.galeri.find(entry => entry.id == id);
        if (item?.foto) {
            const marker = '/storage/v1/object/public/galeri/';
            const index = item.foto.indexOf(marker);
            if (index !== -1) {
                const path = item.foto.substring(index + marker.length);
                await state.supabaseClient.storage.from('galeri').remove([path]);
            }
        }
        await state.supabaseClient.from('galeri').delete().eq('id', id);
        await loadAllData();
    } else {
        state.galeri = state.galeri.filter(item => item.id != id);
        persistLocalData(); renderAll();
    }
    showToast('Foto kegiatan dihapus.');
}

window.addEventListener('DOMContentLoaded', () => {
    const dateInput = document.getElementById('b-tanggal');
    if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
    initSupabase(); loadAllData();
});

// Runtime fixes
document.getElementById('b-tanggal')?.addEventListener('change', function () {
    const date = new Date(this.value);
    if (!isNaN(date)) {
        this.value = date.toISOString().split('T')[0];
    }
});
