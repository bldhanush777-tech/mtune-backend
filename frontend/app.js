/**
 * ==========================================================================
 * MTUNE FRONTEND CORE STATE ENGINE & SIMULATION ENGINE
 * ==========================================================================
 */

// GLOBAL APP STATE ENGINE
const AppState = {
    currentUser: null,
    activeTheme: 'premium-dark',
    activeChatContact: null,
    audioContext: null,
    mediaRecorder: null,
    recordedChunks: [],
    recordingTimer: null,
    secondsRecorded: 0,
    
    // MOCK DATA STORAGE STORAGE MODULE FOR SHOWCASING DEMOS
    mockDatabase: {
        masters: [
            { id: 'm1', name: 'Zakir Hussain', role: 'Instrumentalist', instrument: 'Tabla / Percussion', avatar: '🪘', followers: 85200, checking: false },
            { id: 'm2', name: 'L. Subramaniam', role: 'Instrumentalist', instrument: 'Carnatic Violin', avatar: '🎻', followers: 64100, checking: false },
            { id: 'm3', name: 'Sid Sriram', role: 'Vocalist', instrument: 'Contemporary Vocalist', avatar: '🎤', followers: 120400, checking: false },
            { id: 'm4', name: 'Niladri Kumar', role: 'Instrumentalist', instrument: 'Zitar / Sitar', avatar: '🪕', followers: 43900, checking: false }
        ],
        feedPosts: [
            { id: 'p1', author: 'Niladri Kumar', role: 'Instrumentalist', instrument: 'Zitar', text: 'Late night improvisation structures in Raag Bhairavi. Refining the pitch parameters.', contentType: 'audio-simulation', relativeNotes: 'E4 -> G4 -> A4 -> B4', likes: 1420, activeLiked: false, comments: [] },
            { id: 'p2', author: 'Sid Sriram', role: 'Vocalist', instrument: 'Vocals', text: 'Acoustic vocal warm-ups inside the sound check greenroom.', contentType: 'text-pitch', relativeNotes: 'C4-E4-G4 Arpeggios', likes: 3205, activeLiked: false, comments: [] }
        ],
        gigs: [
            { id: 'g1', title: 'Fusion Ensemble Auditions', organization: 'Bengaluru Arts Guild', location: 'Chowdiah Memorial Hall', description: 'Seeking classical instrumentalists cross-trained in jazz syncopation frameworks.', budget: '₹25,000 / Session' },
            { id: 'g2', title: 'Studio Session Recording Work', organization: 'Echo Records India', location: 'Indiranagar Studio Deck B', description: 'Requires high-precision Carnatic flautist for experimental cinematic background layers.', budget: '₹12,000 / Day' }
        ]
    }
};

// INITIALIZATION HOOKS
window.addEventListener('DOMContentLoaded', () => {
    executeCreativeSplashSequence();
    bindThemeConfigurationSwitch();
    initializeAuthFormToggles();
    setupWebAudioKeyboard();
    bindMainApplicationForms();
    bindNavigationDockSystem();
    setupMicrophoneRecorderEngine();
});

/* ==========================================================================
   1. INTRO SPLASH ENGINE WITH RADIAL VECTOR FLOWS
   ========================================================================== */
function executeCreativeSplashSequence() {
    const emitter = document.getElementById('splash-emitter');
    const noteSymbols = ['♪', '♫', '♬', '𝄞', '𝄢', '♩', '⚯'];
    
    // Programmatic instantiation of radial particle vectors
    for (let i = 0; i < 60; i++) {
        const noteNode = document.createElement('span');
        noteNode.className = 'floating-note-node';
        noteNode.innerText = noteSymbols[Math.floor(Math.random() * noteSymbols.length)];
        
        // Generate uniform layout vectors over a radial canvas geometry
        const theta = Math.random() * Math.PI * 2;
        const radiusMagnitude = 150 + Math.random() * 350; 
        const dx = Math.cos(theta) * radiusMagnitude;
        const dy = Math.sin(theta) * radiusMagnitude;
        const structuralRotation = Math.random() * 360;
        const internalDelay = Math.random() * 1.5;
        
        noteNode.style.setProperty('--dx', `${dx}px`);
        noteNode.style.setProperty('--dy', `${dy}px`);
        noteNode.style.setProperty('--rot', `${structuralRotation}deg`);
        noteNode.style.styleFloat = 'left';
        noteNode.style.animationDelay = `${internalDelay}s`;
        
        emitter.appendChild(noteNode);
    }
    
    // Visual terminal sequence at 5-second boundary
    setTimeout(() => {
        const splashOverlay = document.getElementById('splash-screen');
        const appCanvas = document.getElementById('app-canvas');
        
        splashOverlay.style.opacity = '0';
        appCanvas.classList.remove('hidden');
        
        setTimeout(() => {
            splashOverlay.remove();
        }, 800);
    }, 5000);
}

/* ==========================================================================
   2. REUSABLE CUSTOM THEME ENGINE INTERFACES
   ========================================================================== */
function bindThemeConfigurationSwitch() {
    const dropdown = document.getElementById('theme-dropdown');
    dropdown.addEventListener('change', (e) => {
        const targetTheme = e.target.value;
        document.documentElement.setAttribute('data-theme', targetTheme);
        AppState.activeTheme = targetTheme;
    });
}

/* ==========================================================================
   3. CREATIVE AUTHENTICATION CARD & INSTRUMENT INTERACTION ENGINE
   ========================================================================== */
function initializeAuthFormToggles() {
    const loginToggle = document.getElementById('tab-login-toggle');
    const signupToggle = document.getElementById('tab-signup-toggle');
    const loginForm = document.getElementById('form-login');
    const signupForm = document.getElementById('form-signup');
    const authAnimationBox = document.getElementById('auth-animation-canvas');

    loginToggle.addEventListener('click', () => {
        loginToggle.classList.add('active');
        signupToggle.classList.remove('active');
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
    });

    signupToggle.addEventListener('click', () => {
        signupToggle.classList.add('active');
        loginToggle.classList.remove('active');
        signupForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
    });

    // Programmatic generation of background floating nodes inside the login card
    const ambientSymbols = ['♩', '𝄡', '♬', '𝄢'];
    setInterval(() => {
        if (document.getElementById('auth-gateway-card')) {
            const node = document.createElement('span');
            node.className = 'auth-rising-note';
            node.innerText = ambientSymbols[Math.floor(Math.random() * ambientSymbols.length)];
            node.style.left = `${Math.random() * 100}%`;
            node.style.animationDuration = `${4 + Math.random() * 4}s`;
            authAnimationBox.appendChild(node);
            setTimeout(() => node.remove(), 6000);
        }
    }, 1200);
}

// POLYPHONIC WEB AUDIO INSTRUMENT SYNTH LOGIC
function setupWebAudioKeyboard() {
    const keyboardContainer = document.getElementById('login-synth-keyboard');
    
    // Frequency conversion matrix mapping equal temperament notations
    const noteFrequencies = {
        'C4': 261.63, 'C#4': 277.18, 'D4': 293.66, 'D#4': 311.13,
        'E4': 329.63, 'F4': 349.23, 'F#4': 369.99, 'G4': 392.00,
        'G#4': 415.30, 'A4': 440.00, 'A#4': 466.16, 'B4': 493.88
    };

    keyboardContainer.addEventListener('mousedown', (e) => {
        const targetKey = e.target.closest('.synth-key');
        if (!targetKey) return;
        
        const stringNote = targetKey.getAttribute('data-note');
        triggerSynthOscillatorWave(noteFrequencies[stringNote]);
        
        targetKey.classList.add('active-playing');
        setTimeout(() => targetKey.classList.remove('active-playing'), 200);
    });

    function triggerSynthOscillatorWave(frequency) {
        try {
            if (!AppState.audioContext) {
                AppState.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            }
            
            const context = AppState.audioContext;
            const oscillator = context.createOscillator();
            const gainNode = context.createGain();
            
            oscillator.type = 'triangle'; // Smooth premium acoustic timbre output
            oscillator.frequency.value = frequency;
            
            gainNode.gain.setValueAtTime(0.4, context.currentTime);
            // Exponential sound decay matching professional acoustic strings
            gainNode.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.6);
            
            oscillator.connect(gainNode);
            gainNode.connect(context.destination);
            
            oscillator.start();
            oscillator.stop(context.currentTime + 0.6);
        } catch (error) {
            console.warn("Web Audio processing paused until formal security token interaction: ", error);
        }
    }
}

/* ==========================================================================
   4. DATA INTAKE FORM ACTIONS & HUB POPULATION MANAGEMENT
   ========================================================================== */
function bindMainApplicationForms() {
    const loginForm = document.getElementById('form-login');
    const signupForm = document.getElementById('form-signup');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const fallbackHandle = document.getElementById('login-username').value;
        transitionToAuthorizedDashboard({
            name: fallbackHandle.split('@')[0],
            handle: fallbackHandle.startsWith('@') ? fallbackHandle : `@${fallbackHandle}`,
            role: 'Instrumentalist',
            gear: 'Default Synth Configuration',
            bio: 'Active artist exploring composition vectors inside the MTune framework.'
        });
    });

    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const chosenHandle = document.getElementById('signup-handle').value;
        transitionToAuthorizedDashboard({
            name: document.getElementById('signup-name').value,
            handle: chosenHandle.startsWith('@') ? chosenHandle : `@${chosenHandle}`,
            role: document.getElementById('signup-role').value,
            gear: document.getElementById('signup-gear').value,
            bio: document.getElementById('signup-bio').value || 'Professional artist verified profile entry.'
        });
    });
}

function transitionToAuthorizedDashboard(userProfileObject) {
    AppState.currentUser = userProfileObject;
    
    // Visual layout transformation
    document.getElementById('auth-gateway-card').remove();
    document.getElementById('global-recorder-node').classList.remove('hidden');
    document.getElementById('main-dashboard-hub').classList.remove('hidden');
    
    // Refresh structural subcomponents
    synchronizeProfilePortfolioDOM();
    renderMusicianRegistryGrid();
    renderTalentShowcaseStream();
    renderGigsOpportunitiesBoard();
    instantiateMessengerDirectory();
}

function synchronizeProfilePortfolioDOM() {
    if (!AppState.currentUser) return;
    document.getElementById('profile-display-name').innerText = AppState.currentUser.name;
    document.getElementById('profile-display-handle').innerText = AppState.currentUser.handle;
    document.getElementById('profile-display-role').innerText = AppState.currentUser.role;
    document.getElementById('profile-display-bio').innerText = AppState.currentUser.bio;
    
    const iconMap = { 'Instrumentalist': '🎸', 'Vocalist': '🎤', 'Producer': '🎛️', 'Lyricist': '✍️' };
    document.getElementById('profile-avatar-symbol').innerText = iconMap[AppState.currentUser.role] || '𝄞';
}

/* ==========================================================================
   5. POP-UP ANIMATION TRANSITIONS FROM NAVIGATION TARGETS
   ========================================================================== */
function bindNavigationDockSystem() {
    const tabs = document.querySelectorAll('.dock-tab-item');
    const panels = document.querySelectorAll('.viewport-panel');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetPanelId = tab.getAttribute('data-target-panel');
            
            // Toggle active tracking metrics on dock components
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Apply specific structural transform positions relative to tab origin
            panels.forEach(panel => {
                if (panel.id === targetPanelId) {
                    panel.classList.add('active');
                } else {
                    panel.classList.remove('active');
                }
            });
        });
    });
}

/* ==========================================================================
   6. INDIVIDUAL WORKSPACE BUILD LOGIC MODULAR METHODS
   ========================================================================== */

// TAB 1: INTERACTIVE AI GURU SIMULATOR CHAT ENGINE
const btnSendGuru = document.getElementById('btn-send-guru');
const inputGuru = document.getElementById('guru-input-field');

if (btnSendGuru && inputGuru) {
    btnSendGuru.addEventListener('click', processGuruInquiryQuery);
    inputGuru.addEventListener('keydown', (e) => { if (e.key === 'Enter') processGuruInquiryQuery(); });
}

function processGuruInquiryQuery() {
    const textValue = inputGuru.value.trim();
    if (!textValue) return;
    
    appendMessageToLogContainer('guru-chat-log', textValue, 'user-msg');
    inputGuru.value = '';

    // Advanced contextual simulated responses tailored to music engineering concepts
    setTimeout(() => {
        let responsePhrase = "Analysis completed. The composition block is structurally valid but can be augmented using a perfect fifth cadence loop.";
        if (textValue.toLowerCase().includes('chord') || textValue.toLowerCase().includes('scale')) {
            responsePhrase = "Scale architecture detected. Ensure your minor seventh chord roots avoid clashing frequencies near the lower mid register to prevent muddy output mix configurations.";
        } else if (textValue.toLowerCase().includes('sitar') || textValue.toLowerCase().includes('violin') || textValue.toLowerCase().includes('guitar')) {
            responsePhrase = "Instrument track parsing executed. Focus on fine-tuning dynamic velocity settings between transition frames to preserve microtonal character.";
        }
        appendMessageToLogContainer('guru-chat-log', responsePhrase, 'bot-msg');
    }, 850);
}

function appendMessageToLogContainer(containerId, text, classModifier) {
    const targetLog = document.getElementById(containerId);
    const wrapper = document.createElement('div');
    wrapper.className = `chat-message ${classModifier}`;
    wrapper.innerHTML = `<p>${text}</p>`;
    targetLog.appendChild(wrapper);
    targetLog.scrollTop = targetLog.scrollHeight;
}

// TAB 2: RENDERING THE RAW INSTAGRAM SHOWCASE STREAM
function renderTalentShowcaseStream() {
    const feedCanvas = document.getElementById('talent-feed-stream');
    feedCanvas.innerHTML = '';

    AppState.mockDatabase.feedPosts.forEach((post, index) => {
        const element = document.createElement('article');
        element.className = 'feed-card';
        element.innerHTML = `
            <div class="card-author-block">
                <div class="avatar-placeholder">🎵</div>
                <div class="author-meta">
                    <h4>${post.author}</h4>
                    <span>${post.role} • ${post.instrument}</span>
                </div>
            </div>
            <p class="post-narrative-text">${post.text}</p>
            <div class="media-post-container">
                <button class="btn-media-play-overlay" onclick="simulateMediaPlaybackNotice(this, '${post.relativeNotes}')">▶</button>
                <div class="simulated-video-canvas">Live Performance Session Track Engine</div>
            </div>
            <div class="card-action-bar">
                <button class="engagement-btn" onclick="toggleFeedLikeCounter(this, ${index})">
                    ❤️ <span class="like-counter-value">${post.likes}</span>
                </button>
                <button class="engagement-btn" onclick="focusDirectCollaborationChannel('${post.author}')">
                    🤝 Request Collaboration Contract
                </button>
            </div>
        `;
        feedCanvas.appendChild(element);
    });
}

window.simulateMediaPlaybackNotice = function(buttonContext, notesToTrigger) {
    buttonContext.innerText = "■";
    // Trigger polyphonic audio context simulations matching historical tracks
    if (AppState.audioContext) {
        const ctx = AppState.audioContext;
        let playIndex = 0;
        const trackingArray = [261.63, 329.63, 392.00, 440.00];
        
        const schedulerInterval = setInterval(() => {
            if (playIndex >= trackingArray.length) {
                clearInterval(schedulerInterval);
                buttonContext.innerText = "▶";
                return;
            }
            const osc = ctx.createOscillator();
            const gNode = ctx.createGain();
            osc.frequency.value = trackingArray[playIndex];
            gNode.gain.setValueAtTime(0.3, ctx.currentTime);
            gNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
            osc.connect(gNode);
            gNode.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.3);
            playIndex++;
        }, 350);
    } else {
        alert(`Initializing raw monitoring feed audio sequence: [${notesToTrigger}]`);
        buttonContext.innerText = "▶";
    }
};

window.toggleFeedLikeCounter = function(buttonRef, dynamicIndex) {
    const postObject = AppState.mockDatabase.feedPosts[dynamicIndex];
    const trackingNode = buttonRef.querySelector('.like-counter-value');
    
    if (!postObject.activeLiked) {
        postObject.likes++;
        postObject.activeLiked = true;
        buttonRef.style.color = 'var(--accent-glow)';
    } else {
        postObject.likes--;
        postObject.activeLiked = false;
        buttonRef.style.color = 'var(--text-secondary)';
    }
    trackingNode.innerText = postObject.likes;
};

// TAB 3: RENDERING THE LINKEDIN MASTER DIRECTORY INDEX GRID
function renderMusicianRegistryGrid() {
    const registryRoot = document.getElementById('network-directory-canvas');
    registryRoot.innerHTML = '';

    AppState.mockDatabase.masters.forEach((master, index) => {
        const cardNode = document.createElement('div');
        cardNode.className = 'profile-master-card';
        cardNode.innerHTML = `
            <div class="avatar-placeholder">${master.avatar}</div>
            <h4>${master.name}</h4>
            <span class="badge-role">${master.role}</span>
            <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom:10px;">${master.instrument}</p>
            <p style="font-size: 0.75rem; color: var(--accent-glow);" id="master-followers-${master.id}">
                ${(master.followers / 1000).toFixed(1)}k Followers
            </p>
            <button class="connect-action-btn ${master.checking ? 'active-following' : ''}" 
                onclick="toggleRegistryFollowState(this, '${master.id}', ${index})">
                ${master.checking ? 'Connected ✓' : 'Follow Artist'}
            </button>
        `;
        registryRoot.appendChild(cardNode);
    });
}

window.toggleRegistryFollowState = function(buttonElement, masterId, indexPosition) {
    const trackingObj = AppState.mockDatabase.masters[indexPosition];
    const followerDisplay = document.getElementById(`master-followers-${masterId}`);
    const followingTracker = document.getElementById('stat-following-count');
    let currentFollowingCount = parseInt(followingTracker.innerText, 10);
    
    if (!trackingObj.checking) {
        trackingObj.followers++;
        trackingObj.checking = true;
        currentFollowingCount++;
        buttonElement.innerText = "Connected ✓";
        buttonElement.classList.add('active-following');
    } else {
        trackingObj.followers--;
        trackingObj.checking = false;
        currentFollowingCount--;
        buttonElement.innerText = "Follow Artist";
        buttonElement.classList.remove('active-following');
    }
    
    followerDisplay.innerText = `${(trackingObj.followers / 1000).toFixed(1)}k Followers`;
    followingTracker.innerText = currentFollowingCount;
};

// TAB 4: PEER GREENROOM MESSENGER SYSTEM LAYOUTS
function instantiateMessengerDirectory() {
    const listSidebar = document.getElementById('messenger-contacts-list');
    listSidebar.innerHTML = '';

    AppState.mockDatabase.masters.forEach(contact => {
        const activeRow = document.createElement('div');
        activeRow.className = 'contact-node-row';
        activeRow.innerHTML = `
            <div class="avatar-placeholder" style="width:30px; height:30px; font-size:0.8rem;">${contact.avatar}</div>
            <div class="contact-meta-row">
                <h5 style="font-size:0.85rem;">${contact.name}</h5>
                <p style="font-size:0.7rem; color: var(--text-secondary);">Link Active</p>
            </div>
        `;
        activeRow.addEventListener('click', () => openDirectGreenroomChatStream(activeRow, contact));
        listSidebar.appendChild(activeRow);
    });
}

function openDirectGreenroomChatStream(htmlRowReference, contactTargetObject) {
    document.querySelectorAll('.contact-node-row').forEach(r => r.classList.remove('active-chat'));
    htmlRowReference.classList.add('active-chat');
    
    AppState.activeChatContact = contactTargetObject;
    
    const panelInputWrapper = document.getElementById('peer-input-wrapper');
    const inputField = document.getElementById('peer-input-field');
    const sendButton = document.getElementById('btn-send-peer');
    
    panelInputWrapper.classList.remove('disabled-state');
    inputField.removeAttribute('disabled');
    sendButton.removeAttribute('disabled');
    
    const chatLog = document.getElementById('peer-chat-log');
    chatLog.innerHTML = `
        <div class="system-status-notice">Secure point-to-point connection established with ${contactTargetObject.name}</div>
        <div class="chat-message bot-msg"><p>Salutations! I monitored your latest raw audition tracking clips. Let's arrange a collaborative arrangement review session next week.</p></div>
    `;
}

const btnSendPeer = document.getElementById('btn-send-peer');
const inputPeer = document.getElementById('peer-input-field');

if (btnSendPeer && inputPeer) {
    btnSendPeer.addEventListener('click', dispatchPeerChatMessage);
    inputPeer.addEventListener('keydown', (e) => { if (e.key === 'Enter') dispatchPeerChatMessage(); });
}

function dispatchPeerChatMessage() {
    const currentText = inputPeer.value.trim();
    if (!currentText) return;
    
    appendMessageToLogContainer('peer-chat-log', currentText, 'user-msg');
    inputPeer.value = '';
}

// TAB 5: OPPORTUNITIES & COLLABORATIVE JOBS MATRIX
function renderGigsOpportunitiesBoard() {
    const boardRoot = document.getElementById('gigs-board-canvas');
    boardRoot.innerHTML = '';

    AppState.mockDatabase.gigs.forEach(gig => {
        const itemNode = document.createElement('div');
        itemNode.className = 'gig-listing-card';
        itemNode.innerHTML = `
            <div style="width:100%;">
                <h4 style="color: var(--accent-glow); font-size:1.05rem;">${gig.title}</h4>
                <p style="font-size:0.8rem; font-weight:600; margin:3px 0;">${gig.organization} — 📍 ${gig.location}</p>
                <p style="font-size:0.85rem; color: var(--text-secondary); margin:8px 0; text-align:justify;">${gig.description}</p>
            </div>
            <div style="width:100%; margin-top:10px;">
                <div class="gig-meta-price">${gig.budget}</div>
                <button class="connect-action-btn" style="background-color: var(--accent-glow); color:#000;" 
                    onclick="alert('Artist Portfolio Credentials dispatched successfully to ${gig.organization} hiring board context.')">
                    Submit Audition Portfolio
                </button>
            </div>
        `;
        boardRoot.appendChild(itemNode);
    });
}

window.focusDirectCollaborationChannel = function(authorName) {
    const navigationTargetTab = document.querySelector('.dock-tab-item[data-target-panel="panel-chat"]');
    if (navigationTargetTab) {
        navigationTargetTab.click();
        const foundContact = AppState.mockDatabase.masters.find(m => m.name === authorName);
        if (foundContact) {
            const sidebarNodes = document.querySelectorAll('.contact-node-row');
            sidebarNodes.forEach(node => {
                if (node.querySelector('h5').innerText === authorName) {
                    node.click();
                }
            });
        }
    }
};

/* ==========================================================================
   7. LIVE AUDIO HARDWARE RECORDING SIMULATION SUITE
   ========================================================================== */
function setupMicrophoneRecorderEngine() {
    const toggleRecordBtn = document.getElementById('btn-toggle-record');
    const statusPanel = document.getElementById('recording-status-panel');
    const stopRecordBtn = document.getElementById('btn-stop-record');
    const timerDisplay = document.getElementById('timer-display');
    const recordText = document.getElementById('record-text');

    toggleRecordBtn.addEventListener('click', async () => {
        if (AppState.mediaRecorder && AppState.mediaRecorder.state === "recording") return;
        
        // Initialize dynamic hardware media pipelines via standard WebRTC APIs
        try {
            const hardwareStream = await navigator.mediaDevices.getUserMedia({ audio: true });
            AppState.mediaRecorder = new MediaRecorder(hardwareStream);
            AppState.recordedChunks = [];
            
            AppState.mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) AppState.recordedChunks.push(event.data);
            };

            AppState.mediaRecorder.onstop = compileAndPublishRecordedStreamBlob;
            
            // Execute runtime capture process
            AppState.mediaRecorder.start();
            recordText.classList.add('hidden');
            statusPanel.classList.remove('hidden');
            
            AppState.secondsRecorded = 0;
            timerDisplay.innerText = "00:00";
            AppState.recordingTimer = setInterval(() => {
                AppState.secondsRecorded++;
                const mins = String(Math.floor(AppState.secondsRecorded / 60)).padStart(2, '0');
                const secs = String(AppState.secondsRecorded % 60).padStart(2, '0');
                timerDisplay.innerText = `${mins}:${secs}`;
            }, 1000);
            
        } catch (err) {
            console.warn("Microphone access denied or hardware missing. Activating software emulation pipeline...", err);
            simulateSoftwareRecordingPipeline();
        }
    });

    stopRecordBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        terminateRecordingProcess();
    });

    function terminateRecordingProcess() {
        clearInterval(AppState.recordingTimer);
        if (AppState.mediaRecorder && AppState.mediaRecorder.state !== "inactive") {
            AppState.mediaRecorder.stop();
            // Free the hardware tracking resources
            AppState.mediaRecorder.stream.getTracks().forEach(track => track.stop());
        } else {
            // End software emulation trace execution loop
            compileAndPublishRecordedStreamBlob(null);
        }
        statusPanel.classList.add('hidden');
        recordText.classList.remove('hidden');
    }

    function simulateSoftwareRecordingPipeline() {
        recordText.classList.add('hidden');
        statusPanel.classList.remove('hidden');
        AppState.secondsRecorded = 0;
        timerDisplay.innerText = "00:00";
        AppState.recordingTimer = setInterval(() => {
            AppState.secondsRecorded++;
            const mins = String(Math.floor(AppState.secondsRecorded / 60)).padStart(2, '0');
            const secs = String(AppState.secondsRecorded % 60).padStart(2, '0');
            timerDisplay.innerText = `${mins}:${secs}`;
        }, 1000);
    }

    function compileAndPublishRecordedStreamBlob(eventArgs) {
        let compiledUrlString = "#";
        
        if (AppState.recordedChunks.length > 0) {
            const rawAudioBlob = new Blob(AppState.recordedChunks, { type: 'audio/webm' });
            compiledUrlString = URL.createObjectURL(rawAudioBlob);
        }
        
        // Build post data node dynamically matching user inputs
        const generatedPostObject = {
            id: `p_user_${Date.now()}`,
            author: AppState.currentUser ? AppState.currentUser.name : "Guest Musician",
            role: AppState.currentUser ? AppState.currentUser.role : "Instrumentalist",
            instrument: AppState.currentUser ? AppState.currentUser.gear : "Raw Session Data",
            text: `Fresh session capture track recorded on the dashboard stream grid interface at ${new Date().toLocaleTimeString()}`,
            contentType: 'hardware-stream',
            relativeNotes: 'Live Mic Data Sequence',
            likes: 0,
            activeLiked: false,
            comments: []
        };
        
        // Push newly instantiated stream track onto local cache stack
        AppState.mockDatabase.feedPosts.unshift(generatedPostObject);
        
        // Force rendering refresh updates on viewport grids
        renderTalentShowcaseStream();
        
        // Redirect display automatically onto feed timeline stream window
        const targetNavTab = document.querySelector('.dock-tab-item[data-target-panel="panel-feed"]');
        if (targetNavTab) targetNavTab.click();
    }
}
async function compileAndPublishRecordedStreamBlob() {
    if (AppState.recordedChunks.length === 0) return;

    const audioBlob = new Blob(AppState.recordedChunks, { type: 'audio/webm' });
    const clientFormPayload = new FormData();
    
    clientFormPayload.append('audioBlob', audioBlob, 'mic_session.webm');
    clientFormPayload.append('author', AppState.currentUser.name);
    clientFormPayload.append('handle', AppState.currentUser.handle);
    clientFormPayload.append('role', AppState.currentUser.role);
    clientFormPayload.append('instrument', AppState.currentUser.gear);
    clientFormPayload.append('text', `Live system capture from MTune Hub.`);

    try {
        // Change localhost to your live Render URL later
        const netResponse = await fetch('http://localhost:5000/api/posts/upload-track', {
            method: 'POST',
            body: clientFormPayload
        });
        const serverResponseData = await netResponse.json();
        
        if (serverResponseData.success) {
            alert("Raw track broadcasted to the global feed successfully!");
            fetchGlobalFeed(); // Call a function to GET /api/posts and refresh the screen
        }
    } catch (networkError) {
        console.error("API routing failure: ", networkError);
    }
}