// ── STATE ────────────────────────────────────────────────────
let currentProgress = 0;
let isTyping = false;
let coveredTopics = new Set();
let hasSentAllTopicsThanks = false;
const coreTopics = ['registration', 'voterId', 'evm', 'nota'];

// ── DOM REFS ─────────────────────────────────────────────────
const chatMessages   = document.getElementById('chat-messages');
const userInput      = document.getElementById('user-input');
const sendBtn        = document.getElementById('send-btn');
const quickReplies   = document.getElementById('quick-replies');
const progressText   = document.getElementById('progress-text');
const progressFill   = document.getElementById('progress-fill');
const resetBtn       = document.getElementById('reset-btn');
const startBtn       = document.getElementById('start-app-btn');
const navLinks       = document.querySelectorAll('.nav-link');
const contentViews   = document.querySelectorAll('.content-view');
const sidebarProg    = document.getElementById('sidebar-progress');
const sidebarLevel   = document.getElementById('sidebar-level');
const dashProgFill   = document.getElementById('dash-progress-fill');
const dashProgText   = document.getElementById('dash-progress-text');
const checklistItems = document.querySelectorAll('#dash-checklist li');
const pageTitle      = document.getElementById('page-title');

// ── PAGE TITLES ───────────────────────────────────────────────
const titles = {
    'dashboard-view': 'Dashboard',
    'journey-view':   'Voting Journey',
    'chat-screen':    'Ask ARYAA',
    'guide-view':     'Voter Guide',
    'quiz-view':      'Knowledge Quiz',
    'myths-view':     'Myths vs Facts',
    'faqs-view':      'FAQs'
};

// ── CONTENT DATABASE ──────────────────────────────────────────
const R = {
    welcome: `<p>🙏 <b>Namaste! I am ARYAA.</b><br>I'm your guide for India's Festival of Democracy.<br><br>How can I help you today?</p>`,

    registration: `<div class="edu-header">VOTER REGISTRATION</div>
<div class="edu-info-card">
<b>Step 1:</b> Visit <b>voters.eci.gov.in</b> or the Voter Helpline App.<br>
<b>Step 2:</b> Fill <b>Form 6</b> for new registration.<br>
<b>Step 3:</b> Upload photo + age proof + address proof.<br>
<b>Step 4:</b> Track status on the NVSP portal.
</div>
<p>Moved to a new city? Use <b>Form 8</b> for address transfer.</p>`,

    voterId: `<div class="edu-header">ID AT THE POLLING BOOTH</div>
<div class="edu-info-card">
You can use any of these <b>12 ECI-approved IDs</b>:<br>
Aadhaar • PAN Card • Driving Licence • Passport • MNREGA Job Card •
Bank Passbook (with photo) • Post Office Passbook • Health Insurance Smart Card •
Pension document (with photo) • Govt. Service ID • MP/MLA/MLC ID • e-EPIC (Digital Voter ID)
</div>
<p>Lost your EPIC card? No problem — use any of the above if your name is in the voter list.</p>`,

    evm: `<div class="edu-header">EVM & VVPAT SECURITY</div>
<div class="edu-info-card">
• <b>EVM</b> is a standalone device — no internet, no Bluetooth, no network connection.<br>
• <b>VVPAT</b> prints a paper slip for <b>7 seconds</b> showing the candidate symbol you voted for.<br>
• Manufactured exclusively by <b>ECIL</b> and <b>BEL</b> under ECI supervision.<br>
• Three-tier administrative checks before and after polling.
</div>
<p>EVMs have never been connected to any external network. They cannot be remotely hacked.</p>`,

    votingDay: `<div class="edu-header">INSIDE THE POLLING BOOTH</div>
<div class="edu-info-card">
<b>Step 1 — ID Check:</b> Officer verifies your name in the voter list and your ID.<br>
<b>Step 2 — Ink Mark:</b> Indelible ink is applied to your left index finger.<br>
<b>Step 3 — Register:</b> Sign/put thumb impression in the register.<br>
<b>Step 4 — Vote:</b> Press the EVM button → Watch the VVPAT slip for 7 seconds to verify.
</div>`,

    types: `<div class="edu-header">TYPES OF ELECTIONS IN INDIA</div>
<table class="edu-table">
<tr><th>Election</th><th>Who Votes?</th><th>Who is Elected?</th></tr>
<tr><td><b>Lok Sabha</b></td><td>All registered voters</td><td>MP (Member of Parliament)</td></tr>
<tr><td><b>Vidhan Sabha</b></td><td>All registered voters</td><td>MLA (Member of Leg. Assembly)</td></tr>
<tr><td><b>Presidential</b></td><td>Elected MPs + MLAs</td><td>President of India</td></tr>
<tr><td><b>Rajya Sabha</b></td><td>Elected MLAs</td><td>Upper house MP</td></tr>
</table>`,

    pmElection: `<div class="edu-header">HOW PM IS ELECTED</div>
<div class="edu-info-card">
• Citizens vote for <b>MPs</b> in their constituency (Lok Sabha election).<br>
• The party/coalition that wins majority (273+ seats) forms the government.<br>
• The leader of that majority party is invited by the President to become <b>Prime Minister</b>.<br>
• The PM is <b>not directly elected</b> by the public.
</div>`,

    cmElection: `<div class="edu-header">HOW CM IS ELECTED</div>
<div class="edu-info-card">
• Citizens vote for <b>MLAs</b> in their constituency (Vidhan Sabha / Assembly election).<br>
• The party that wins majority in the state legislature forms the government.<br>
• The leader of that majority party becomes the <b>Chief Minister</b>.<br>
• The CM is <b>not directly elected</b> by the public.
</div>`,

    nota: `<div class="edu-header">NOTA – NONE OF THE ABOVE</div>
<div class="edu-info-card">
• NOTA is the last button on the EVM ballot.<br>
• It is a <b>formal, official</b> expression of dissatisfaction with all candidates.<br>
• Your vote is fully <b>secret</b> — no one can trace it.<br>
• If NOTA gets the most votes, the candidate with the next highest vote still wins (currently), but it sends a strong democratic signal.
</div>`,

    kyc: `<div class="edu-header">KYC – KNOW YOUR CANDIDATE</div>
<div class="edu-info-card">
The ECI's <b>KYC App</b> (available at ECI website) lets you view:<br>
• Criminal antecedents (pending cases)<br>
• Declared assets and liabilities<br>
• Educational qualifications<br>
• Source: Self-declared affidavit submitted during nomination.
</div>
<p>This is non-partisan information published by ECI to empower voters.</p>`,

    problems: `<div class="edu-header">COMMON VOTER PROBLEMS</div>
<div class="edu-info-card">
• <b>Name missing from list:</b> Check <b>electoralsearch.eci.gov.in</b>. Apply Form 6 if not found.<br>
• <b>Moved to new city:</b> Apply Form 8 for address transfer. You can only vote in ONE constituency.<br>
• <b>Lost Voter ID:</b> Use any of the 12 approved IDs if your name is in the roll.<br>
• <b>Name incorrect:</b> Apply Form 8A for name correction at the ECI portal.
</div>`,

    rights: `<div class="edu-header">YOUR VOTER RIGHTS</div>
<div class="edu-info-card">
• <b>Right to Vote:</b> Every citizen 18+ can vote (Article 326).<br>
• <b>Secret Ballot:</b> No one can find out who you voted for.<br>
• <b>NOTA:</b> Right to reject all candidates.<br>
• <b>Tendered Vote:</b> If someone voted in your name, you can file a Tendered Vote.<br>
• <b>Complaint:</b> Call <b>1950</b> (Voter Helpline) to report violations or booth misconduct.
</div>`,

    fallback: `<p>I can help you with:<br><br>
📝 <b>Registration</b> — Form 6, eligibility, NVSP portal<br>
🆔 <b>Voter ID</b> — EPIC card, 12 alternative IDs<br>
🗳️ <b>Polling Day</b> — Booth process, EVM, VVPAT<br>
🏛️ <b>Election Types</b> — PM, CM, President elections<br>
⭕ <b>NOTA</b> — Your right to reject<br>
🔍 <b>KYC App</b> — Check candidate backgrounds<br><br>
Ask me anything about the Indian election process!</p>`
};

// ── NAVIGATION ────────────────────────────────────────────────
function navigateTo(targetId) {
    contentViews.forEach(v => v.classList.remove('active'));
    const t = document.getElementById(targetId);
    if (t) t.classList.add('active');
    navLinks.forEach(l => {
        if (l.getAttribute('data-target') === targetId) l.classList.add('active');
        else l.classList.remove('active');
    });
    if (pageTitle && titles[targetId]) pageTitle.textContent = titles[targetId];
    if (targetId === 'chat-screen' && chatMessages.children.length === 0) {
        initChat();
        setTimeout(() => { showTyping(); setTimeout(() => { hideTyping(); showWelcome(); }, 800); }, 100);
    }
}

function showWelcome() {
    addBotMessage(R.welcome);
    setQRs([
        { label: '📝 Register to Vote', action: 'registration' },
        { label: '🗳️ Polling Day Guide', action: 'votingDay' },
        { label: '🔍 Candidate KYC', action: 'kyc' },
        { label: '🏛️ Election Types', action: 'types' }
    ]);
}

// ── PROGRESS ──────────────────────────────────────────────────
function updateProgress(p) {
    currentProgress = p;
    if (progressFill) progressFill.style.width = p + '%';
    if (dashProgFill) dashProgFill.style.width = p + '%';
    if (dashProgText) dashProgText.textContent = p + '% Complete';
    if (sidebarProg) sidebarProg.style.width = p + '%';
    if (progressText) {
        const filled = Math.floor(p / 10);
        progressText.textContent = '[🇮🇳' + '▓'.repeat(filled) + '░'.repeat(10 - filled) + '] ' + p + '% Vote-Ready';
    }
    if (sidebarLevel) {
        sidebarLevel.textContent = p < 20 ? 'Beginner' : p < 50 ? 'Learner' : p < 80 ? 'Prepared' : 'Vote-Ready! 🎉';
    }
}

function getChecklistProgress() {
    const total = checklistItems.length;
    const done = Array.from(checklistItems).filter(item => item.classList.contains('done')).length;
    return total ? Math.round((done / total) * 100) : 0;
}

function syncChecklistProgress() {
    const checklistProgress = getChecklistProgress();
    updateProgress(Math.max(currentProgress, checklistProgress));
}

function toggleChecklistItem(item) {
    item.classList.toggle('done');
    const icon = item.querySelector('i');
    if (icon) {
        icon.className = item.classList.contains('done') ? 'fa-solid fa-square-check' : 'fa-regular fa-square';
    }
    syncChecklistProgress();
}

function setupChecklist() {
    checklistItems.forEach(item => {
        item.addEventListener('click', () => toggleChecklistItem(item));
    });
}

function resetChecklist() {
    checklistItems.forEach(item => {
        item.classList.remove('done');
        const icon = item.querySelector('i');
        if (icon) icon.className = 'fa-regular fa-square';
    });
    syncChecklistProgress();
}

// ── CHAT UI ───────────────────────────────────────────────────
function setQRs(arr) {
    quickReplies.innerHTML = '';
    arr.forEach(r => {
        const b = document.createElement('button');
        b.className = 'qr-btn';
        b.innerHTML = r.label;
        b.onclick = () => handleInput(r.label, r.action);
        quickReplies.appendChild(b);
    });
}

function addMsg(html, sender) {
    const w = document.createElement('div');
    w.className = 'msg-wrapper ' + sender;
    const t = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    w.innerHTML = `<div class="msg-bubble">${html}</div><div class="msg-time">${t}</div>`;
    chatMessages.appendChild(w);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}
function addBotMessage(html) { addMsg(html, 'bot'); }
function addUserMessage(html) { addMsg(html, 'user'); }

function showTyping() {
    isTyping = true;
    const w = document.createElement('div');
    w.className = 'msg-wrapper bot'; w.id = 'typing-ind';
    w.innerHTML = `<div class="msg-bubble" style="padding:12px 16px"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>`;
    chatMessages.appendChild(w);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}
function hideTyping() {
    isTyping = false;
    const t = document.getElementById('typing-ind');
    if (t) t.remove();
}

function initChat() {
    chatMessages.innerHTML = '';
    quickReplies.innerHTML = '';
    coveredTopics.clear();
    hasSentAllTopicsThanks = false;
    updateProgress(0);
}

function shouldSendAllTopicsThanks() {
    return !hasSentAllTopicsThanks && coreTopics.every(topic => coveredTopics.has(topic));
}

function maybeSendAllTopicsThanks() {
    if (!shouldSendAllTopicsThanks()) return;
    hasSentAllTopicsThanks = true;
    setTimeout(() => {
        addBotMessage(`<p>🎉 Wonderful! You've covered all the essential topics! Have a great day, and don't forget to VOTE! 🗳️</p>`);
    }, 800);
}

// ── RESPONSE LOGIC ────────────────────────────────────────────
function handleInput(text, action) {
    if (isTyping || !text.trim()) return;
    userInput.value = '';
    setQRs([]);
    addUserMessage(text);
    showTyping();
    setTimeout(() => { hideTyping(); respond(text.toLowerCase(), action); }, 900);
}

function respond(text, action) {
    const common = [
        { label: '📝 Register', action: 'registration' },
        { label: '🆔 Valid IDs', action: 'voterId' },
        { label: '🔒 EVM Info', action: 'evm' },
        { label: '⭕ NOTA', action: 'nota' }
    ];

    let msg = '', qrs = common, prog = currentProgress;
    let trackedTopic = null;

    // Misinformation guard
    if (text.includes('hack') || text.includes('fraud') || text.includes('rig')) {
        msg = R.evm; prog = Math.max(prog, 40);
        qrs = [{ label: '🗳️ Booth Process', action: 'votingDay' }, ...common];
    }
    // Registration
    else if (action === 'registration' || text.includes('register') || text.includes('form 6') || text.includes('nvsp')) {
        msg = R.registration; prog = Math.max(prog, 25);
        trackedTopic = 'registration';
    }
    // Valid IDs / Lost ID
    else if (action === 'voterId' || text.includes('id') || text.includes('epic') || text.includes('lost') || text.includes('12')) {
        msg = R.voterId; prog = Math.max(prog, 40);
        trackedTopic = 'voterId';
    }
    // EVM / VVPAT
    else if (action === 'evm' || text.includes('evm') || text.includes('vvpat') || text.includes('machine')) {
        msg = R.evm; prog = Math.max(prog, 55);
        trackedTopic = 'evm';
    }
    // Voting day / booth
    else if (action === 'votingDay' || text.includes('booth') || text.includes('polling') || text.includes('voting day')) {
        msg = R.votingDay; prog = Math.max(prog, 70);
    }
    // Election types
    else if (action === 'types' || text.includes('election type') || text.includes('lok sabha') || text.includes('vidhan')) {
        msg = R.types;
        qrs = [{ label: '👑 PM Election', action: 'pmElection' }, { label: '🏙️ CM Election', action: 'cmElection' }, { label: '📝 Register', action: 'registration' }];
        prog = Math.max(prog, 50);
    }
    else if (action === 'pmElection' || text.includes('prime minister') || text.includes('pm ')) {
        msg = R.pmElection; prog = Math.max(prog, 60);
    }
    else if (action === 'cmElection' || text.includes('chief minister') || text.includes(' cm')) {
        msg = R.cmElection; prog = Math.max(prog, 60);
    }
    // NOTA
    else if (action === 'nota' || text.includes('nota')) {
        msg = R.nota; prog = Math.max(prog, 80);
        trackedTopic = 'nota';
    }
    // KYC / Candidate
    else if (action === 'kyc' || text.includes('kyc') || text.includes('candidate') || text.includes('criminal')) {
        msg = R.kyc; prog = Math.max(prog, 65);
    }
    // Rights
    else if (text.includes('right') || text.includes('tendered')) {
        msg = R.rights; prog = Math.max(prog, 75);
    }
    // Problems
    else if (text.includes('missing') || text.includes('not in list') || text.includes('address change') || text.includes('moved')) {
        msg = R.problems; prog = Math.max(prog, 45);
    }
    // Welcome / Hello
    else if (action === 'welcome' || text.includes('hello') || text.includes('hi') || text.includes('namaste') || text.includes('start')) {
        showWelcome(); return;
    }
    // Thank you / Thanks
    else if (text.includes('thank') || text.includes('thanks')) {
        msg = `<p>🙏 You're welcome! If you need anything else, I am here to help.</p>`;
        qrs = [{ label: '📝 Register', action: 'registration' }, { label: '🗳️ Polling Day', action: 'votingDay' }, { label: '🔍 KYC Info', action: 'kyc' }];
    }
    else {
        msg = R.fallback;
    }

    if (trackedTopic) coveredTopics.add(trackedTopic);
    addBotMessage(msg);
    setQRs(qrs);
    updateProgress(prog);
    maybeSendAllTopicsThanks();
    if (prog >= 100) {
        setTimeout(() => addBotMessage(`<p>🎉 <b>Congratulations!</b> Your Voter Readiness Score is <b>10/10</b>!<br>You are fully prepared for the Festival of Democracy. Go vote! 🇮🇳</p>`), 500);
    }
}

// ── QUIZ MODE ─────────────────────────────────────────────────
const quizData = [
    {
        q: 'Who directly elects the Prime Minister of India?',
        opts: ['The entire public directly', 'Elected MPs of the majority party', 'The President of India'],
        ans: 1,
        exp: 'Citizens vote for MPs. The majority party\'s leader becomes PM.'
    },
    {
        q: 'Which form is used for new voter registration in India?',
        opts: ['Form 8', 'Form 6', 'Form 7A'],
        ans: 1,
        exp: 'Form 6 is filed on voters.eci.gov.in for new voter registration.'
    },
    {
        q: 'What is the minimum age to vote in India?',
        opts: ['21 years', '25 years', '18 years'],
        ans: 2,
        exp: 'A citizen must be 18 years or older on the qualifying date.'
    },
    {
        q: 'What does VVPAT do?',
        opts: ['Sends vote data to ECI servers', 'Prints a paper slip for 7 seconds to verify your vote', 'Records voter identity'],
        ans: 1,
        exp: 'VVPAT prints a slip for 7 seconds showing the candidate symbol you voted for.'
    },
    {
        q: 'How many ECI-approved alternative ID documents can you use at a polling booth?',
        opts: ['5', '8', '12'],
        ans: 2,
        exp: 'ECI accepts 12 documents including Aadhaar, PAN, Driving Licence, Passport, and more.'
    }
];

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function startQuizMode() {
    quizIndex = 0; quizScore = 0; quizAnswered = false;
    document.getElementById('quiz-start').style.display = 'none';
    document.getElementById('quiz-active').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    renderQuestion();
}

function renderQuestion() {
    if (quizIndex >= quizData.length) { showQuizResult(); return; }
    quizAnswered = false;
    const q = quizData[quizIndex];
    document.getElementById('quiz-q-count').textContent = `Question ${quizIndex + 1} of ${quizData.length}`;
    document.getElementById('quiz-prog-fill').style.width = ((quizIndex / quizData.length) * 100) + '%';
    document.getElementById('quiz-q-text').textContent = q.q;
    const opts = document.getElementById('quiz-options');
    opts.innerHTML = '';
    q.opts.forEach((opt, i) => {
        const b = document.createElement('button');
        b.className = 'quiz-opt';
        b.textContent = opt;
        b.onclick = () => answerQuiz(i, b, q);
        opts.appendChild(b);
    });
    const fb = document.getElementById('quiz-feedback');
    fb.className = 'quiz-feedback'; fb.textContent = '';
}

function answerQuiz(chosen, btn, q) {
    if (quizAnswered) return;
    quizAnswered = true;
    const allBtns = document.querySelectorAll('.quiz-opt');
    allBtns[q.ans].classList.add('correct');
    const fb = document.getElementById('quiz-feedback');
    if (chosen === q.ans) {
        quizScore++;
        btn.classList.add('correct');
        fb.textContent = '✅ Correct! ' + q.exp;
        fb.className = 'quiz-feedback show good';
    } else {
        btn.classList.add('wrong');
        fb.textContent = '❌ ' + q.exp;
        fb.className = 'quiz-feedback show bad';
    }
    setTimeout(() => { quizIndex++; renderQuestion(); }, 1800);
}

function showQuizResult() {
    document.getElementById('quiz-active').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'block';
    document.getElementById('quiz-score-display').textContent = quizScore + '/5';
    document.getElementById('quiz-prog-fill') && (document.getElementById('quiz-prog-fill').style.width = '100%');
    const titles_ = ['Keep Learning!', 'Good Start!', 'Well Done!', 'Excellent!', 'Vote-Ready Champion! 🏆'];
    const msgs = [
        'Review the Voter Guide to strengthen your knowledge.',
        'You know the basics. Explore the Voter Guide for more.',
        'Solid knowledge! Check the Myths vs Facts section.',
        'Great job! You\'re nearly vote-ready.',
        'Perfect score! You are fully prepared for democracy. 🇮🇳'
    ];
    const idx = Math.min(quizScore, 4);
    document.getElementById('quiz-result-title').textContent = titles_[idx];
    document.getElementById('quiz-result-msg').textContent = msgs[idx];
    updateProgress(Math.min(100, currentProgress + quizScore * 10));
}

function resetQuiz() {
    document.getElementById('quiz-start').style.display = 'block';
    document.getElementById('quiz-active').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'none';
}

// ── FAQ TOGGLE ────────────────────────────────────────────────
function toggleFaq(btn) {
    const ans = btn.nextElementSibling;
    const isOpen = ans.classList.contains('open');
    document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
    document.querySelectorAll('.faq-q').forEach(q => q.classList.remove('open'));
    if (!isOpen) { ans.classList.add('open'); btn.classList.add('open'); }
}

// ── EVENT LISTENERS ───────────────────────────────────────────
startBtn.addEventListener('click', () => {
    document.getElementById('welcome-screen').classList.remove('active');
    document.getElementById('main-app').classList.add('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        navigateTo(link.getAttribute('data-target'));
    });
});

sendBtn.addEventListener('click', () => handleInput(userInput.value));
userInput.addEventListener('keypress', e => { if (e.key === 'Enter') handleInput(userInput.value); });
resetBtn.addEventListener('click', () => { initChat(); });

// ── INIT ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => { updateProgress(0); setupChecklist(); });
