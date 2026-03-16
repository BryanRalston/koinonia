/* ============================================
   Koinonia — app.js
   A companion presence for the isolated.
   ============================================ */

(function () {
    'use strict';

    function getTimeGreeting() {
        var hour = new Date().getHours();
        if (hour >= 23 || hour < 4) return "You're up late. That's okay. Stay as long as you need.";
        if (hour < 7) return "The morning is almost here. Stay as long as you need.";
        if (hour >= 18) return "The day is winding down. Stay as long as you need.";
        return "Take a breath. Stay as long as you need.";
    }

    // ========================================
    // Daily Word
    // ========================================

    const DAILY_WORDS = [
        { text: "He heals the brokenhearted and binds up their wounds.", ref: "Psalm 147:3" },
        { text: "The Lord is near to all who call on him.", ref: "Psalm 145:18" },
        { text: "Cast your burden on the Lord, and he will sustain you.", ref: "Psalm 55:22" },
        { text: "Even the darkness is not dark to you; the night is bright as the day.", ref: "Psalm 139:12" },
        { text: "He gives power to the faint, and to him who has no might he increases strength.", ref: "Isaiah 40:29" },
        { text: "I have said these things to you, that in me you may have peace. In the world you will have tribulation. But take heart; I have overcome the world.", ref: "John 16:33" },
        { text: "The Lord your God is in your midst, a mighty one who will save; he will rejoice over you with gladness; he will quiet you by his love.", ref: "Zephaniah 3:17" },
        { text: "Come to me, all who labor and are heavy laden, and I will give you rest.", ref: "Matthew 11:28" },
        { text: "When you pass through the waters, I will be with you; and through the rivers, they shall not overwhelm you.", ref: "Isaiah 43:2" },
        { text: "He knows the way that I take; when he has tested me, I shall come out as gold.", ref: "Job 23:10" },
        { text: "You keep track of all my sorrows. You have collected all my tears in your bottle.", ref: "Psalm 56:8 (NLT)" },
        { text: "The eternal God is your refuge, and underneath are the everlasting arms.", ref: "Deuteronomy 33:27" },
        { text: "I will never leave you nor forsake you.", ref: "Hebrews 13:5" },
        { text: "In my distress I called to the Lord, and he answered me.", ref: "Psalm 120:1" },
        { text: "The Lord is my shepherd; I shall not want. He makes me lie down in green pastures.", ref: "Psalm 23:1\u20132" },
        { text: "Blessed are those who mourn, for they shall be comforted.", ref: "Matthew 5:4" },
        { text: "For I know the plans I have for you, declares the Lord, plans for welfare and not for evil, to give you a future and a hope.", ref: "Jeremiah 29:11" },
        { text: "He who dwells in the shelter of the Most High will abide in the shadow of the Almighty.", ref: "Psalm 91:1" },
        { text: "Peace I leave with you; my peace I give to you. Not as the world gives do I give to you. Let not your hearts be troubled, neither let them be afraid.", ref: "John 14:27" },
        { text: "The Lord is gracious and merciful, slow to anger and abounding in steadfast love.", ref: "Psalm 145:8" },
        { text: "We are afflicted in every way, but not crushed; perplexed, but not driven to despair.", ref: "2 Corinthians 4:8" },
        { text: "God is our refuge and strength, a very present help in trouble.", ref: "Psalm 46:1" },
        { text: "Weeping may tarry for the night, but joy comes with the morning.", ref: "Psalm 30:5" },
        { text: "He will wipe away every tear from their eyes, and death shall be no more.", ref: "Revelation 21:4" },
        { text: "The righteous cry out, and the Lord hears them; he delivers them from all their troubles.", ref: "Psalm 34:17" },
        { text: "My flesh and my heart may fail, but God is the strength of my heart and my portion forever.", ref: "Psalm 73:26" },
        { text: "For his anger is but for a moment, and his favor is for a lifetime.", ref: "Psalm 30:5" },
        { text: "I sought the Lord, and he answered me and delivered me from all my fears.", ref: "Psalm 34:4" },
        { text: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles.", ref: "Isaiah 40:31" },
        { text: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.", ref: "Psalm 34:18" },
        { text: "Neither death nor life, neither angels nor demons, neither the present nor the future, nor any powers, neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God.", ref: "Romans 8:38\u201339" }
    ];

    function getDailyWord() {
        return DAILY_WORDS[new Date().getDate() - 1];
    }

    // ========================================
    // Content Data
    // ========================================

    const PATHS = [
        {
            id: 'sleepless',
            label: "I can't sleep",
            blocks: [
                { type: 'text', content: "The night feels longer when you're the only one awake." },
                { type: 'text', content: "But you're not the only one awake." },
                { type: 'text', content: "Right now, someone else is staring at their ceiling too. And Someone who never sleeps is watching over both of you." },
                {
                    type: 'scripture',
                    content: "He who watches over you will not slumber; indeed, he who watches over Israel will neither slumber nor sleep.",
                    ref: 'Psalm 121:3\u20134'
                },
                { type: 'text', content: "You don't have to solve anything tonight. Tomorrow will have its own concerns. Right now, you're allowed to just be here." },
                { type: 'breathing' }
            ]
        },
        {
            id: 'heavy',
            label: "I'm carrying something heavy",
            blocks: [
                { type: 'text', content: "You've been strong for a long time. Maybe longer than anyone knows." },
                { type: 'text', content: "There's a story about a prophet named Elijah. He'd just done the most incredible thing of his life \u2014 called fire down from heaven. And the very next day, he was so exhausted he sat under a tree and asked God to let him die." },
                { type: 'text', content: "God didn't lecture him. Didn't remind him of the miracle. He let Elijah sleep. Sent him food. And when Elijah woke up, God said: \u2018The journey is too much for you.\u2019" },
                { type: 'text', content: "He already knew." },
                {
                    type: 'scripture',
                    content: "Then he lay down under the bush and fell asleep. All at once an angel touched him and said, \u2018Get up and eat.\u2019 He looked around, and there by his head was some bread baked over hot coals, and a jar of water.",
                    ref: '1 Kings 19:5\u20136'
                },
                { type: 'text', content: "Whatever you're carrying \u2014 He already knows it's too much. You don't have to convince anyone." }
            ]
        },
        {
            id: 'alone',
            label: 'I feel alone',
            blocks: [
                { type: 'text', content: "Loneliness isn't the absence of people. Sometimes it's deepest in a full room." },
                { type: 'text', content: "David \u2014 warrior, king, poet \u2014 wrote this in one of his lowest moments:" },
                {
                    type: 'scripture',
                    content: "Turn to me and be gracious to me, for I am lonely and afflicted. Relieve the troubles of my heart and free me from my anguish.",
                    ref: 'Psalm 25:16\u201317'
                },
                { type: 'text', content: "He didn't pretend to be fine. He didn't power through. He said: I'm lonely and it hurts." },
                { type: 'text', content: "And that honesty was what God wanted." },
                { type: 'text', content: "You don't have to perform okayness here." }
            ]
        },
        {
            id: 'faith',
            label: 'My faith feels far away',
            blocks: [
                { type: 'text', content: "That's not a failure. That's honest." },
                { type: 'text', content: "Some of the most faithful people in scripture went through seasons where God felt silent. David, Job, even Jesus on the cross \u2014 \u2018My God, why have you forsaken me?\u2019" },
                { type: 'text', content: "Spiritual darkness isn't proof that you've been abandoned. Sometimes it's proof that you were close enough to notice the distance." },
                {
                    type: 'scripture',
                    content: "Why, my soul, are you downcast? Why so disturbed within me? Put your hope in God, for I will yet praise him.",
                    ref: 'Psalm 42:5'
                },
                { type: 'text', content: "The \u2018yet\u2019 is everything. Not \u2018I praise him now.\u2019 Not \u2018I feel his presence.\u2019 Just \u2014 yet. I will. Someday." },
                { type: 'text', content: "That's enough." }
            ]
        },
        {
            id: 'grieving',
            label: "I'm grieving",
            blocks: [
                { type: 'text', content: "There's nothing to fix here. Grief isn't a problem to solve." },
                { type: 'text', content: "Jesus stood at the tomb of his friend Lazarus. He already knew he was about to raise him from the dead. He knew the ending." },
                { type: 'text', content: "And he wept anyway." },
                {
                    type: 'scripture',
                    content: "Jesus wept.",
                    ref: 'John 11:35'
                },
                { type: 'text', content: "The shortest verse in the Bible, and maybe the most important. Even knowing everything would be okay, he felt the loss. He stood in it." },
                { type: 'text', content: "You're allowed to stand in it too. For as long as you need." }
            ]
        },
        {
            id: 'caregiver',
            label: "I'm caring for someone",
            blocks: [
                { type: 'text', content: "Nobody sees the person holding everyone else together." },
                { type: 'text', content: "You woke up today and chose to keep going. You made the meals, managed the medications, absorbed the hard emotions. You smiled when you didn\u2019t feel like it." },
                { type: 'text', content: "Martha was doing the same thing. Running the house, serving everyone, making sure it all worked. And when she finally broke and said \u2018Lord, don\u2019t you care?\u2019 \u2014 He didn\u2019t scold her. He said her name twice. \u2018Martha, Martha.\u2019" },
                { type: 'text', content: "He saw her. Not the tasks. Her." },
                {
                    type: 'scripture',
                    content: "Martha, Martha, you are worried and upset about many things, but few things are needed \u2014 or indeed only one.",
                    ref: 'Luke 10:41\u201342'
                },
                { type: 'text', content: "You are not a function. You are not the sum of what you do for others. You are seen, and you are loved apart from your usefulness." }
            ]
        },
        {
            id: 'anxious',
            label: "I can't stop the thoughts",
            blocks: [
                { type: 'text', content: "Your mind won\u2019t quiet down. Every thought leads to another, and another, and they\u2019re all loud." },
                { type: 'text', content: "You\u2019ve probably been told to \u2018just stop worrying.\u2019 As if you hadn\u2019t thought of that." },
                { type: 'text', content: "David knew this feeling. He wrote songs about it \u2014 not because he had answers, but because getting the words out was the only thing that helped." },
                {
                    type: 'scripture',
                    content: "When anxiety was great within me, your consolation brought me joy.",
                    ref: 'Psalm 94:19'
                },
                { type: 'text', content: "Notice he didn\u2019t say the anxiety left. He said joy showed up alongside it. Sometimes that\u2019s what it looks like \u2014 not the absence of noise, but a voice underneath it." },
                { type: 'text', content: "You don\u2019t have to untangle every thread tonight. Let them be tangled. Be here instead." },
                { type: 'breathing' }
            ]
        },
        {
            id: 'shame',
            label: "I feel ashamed",
            blocks: [
                { type: 'text', content: "Shame tells you that you are the problem. Not that you did something wrong \u2014 that you are something wrong." },
                { type: 'text', content: "It\u2019s the loneliest feeling there is, because it convinces you that if anyone really knew you, they\u2019d leave." },
                { type: 'text', content: "There was a woman who crashed a dinner party to see Jesus. She was known in town \u2014 and not for anything good. She knelt at his feet, crying, and everyone in the room judged her for it." },
                { type: 'text', content: "Jesus didn\u2019t. He turned to her and said:" },
                {
                    type: 'scripture',
                    content: "Your sins are forgiven. Your faith has saved you; go in peace.",
                    ref: 'Luke 7:48\u201350'
                },
                { type: 'text', content: "He said it in front of everyone. Not quietly in a corner. In front of the people whose opinion she feared most." },
                { type: 'text', content: "Whatever shame is telling you right now \u2014 it\u2019s not the final word." }
            ]
        },
        {
            id: 'angry',
            label: "I'm angry at God",
            blocks: [
                { type: 'text', content: "Good." },
                { type: 'text', content: "That\u2019s not sarcasm. If you\u2019re angry at God, it means you still believe He\u2019s there. It means you expected something from Him, and He didn\u2019t deliver." },
                { type: 'text', content: "You\u2019re in good company. Job lost everything \u2014 children, health, wealth \u2014 and said this to God\u2019s face:" },
                {
                    type: 'scripture',
                    content: "I cry out to you, God, but you do not answer; I stand up, but you merely look at me. You turn on me ruthlessly; with the might of your hand you attack me.",
                    ref: 'Job 30:20\u201321'
                },
                { type: 'text', content: "That\u2019s in the Bible. God kept it there. He didn\u2019t edit out the parts where His people were furious with Him." },
                { type: 'text', content: "He would rather have your anger than your silence." },
                { type: 'text', content: "So be angry. Say it out loud. He can take it." }
            ]
        },
        {
            id: 'chronic',
            label: "My body is fighting me",
            blocks: [
                { type: 'text', content: "Pain that doesn\u2019t end changes everything. It changes how you sleep, how you think, how you relate to your own body." },
                { type: 'text', content: "And the worst part isn\u2019t always the pain itself. It\u2019s the isolation. People stop asking. They move on. The world keeps going at a speed your body can\u2019t match." },
                { type: 'text', content: "Paul had something like this. He called it a \u2018thorn in his flesh.\u2019 He begged God three times to take it away." },
                { type: 'text', content: "God didn\u2019t." },
                {
                    type: 'scripture',
                    content: "My grace is sufficient for you, for my power is made perfect in weakness.",
                    ref: '2 Corinthians 12:9'
                },
                { type: 'text', content: "That\u2019s not a comfortable answer. Paul didn\u2019t pretend it was. But he found something in it \u2014 that needing help wasn\u2019t failure. It was the whole point." },
                { type: 'text', content: "Your body is not your enemy. It\u2019s carrying you through something no one else can see." }
            ]
        },
        {
            id: 'quiet',
            label: 'I just need quiet',
            isQuiet: true,
            stages: [
                "Be still, and know that I am God.",
                "Be still, and know that I am.",
                "Be still, and know.",
                "Be still.",
                "Be."
            ],
            ref: 'Psalm 46:10'
        }
    ];

    const BREATHING_LABELS = [
        { text: 'Breathe in\u2026', start: 0, end: 4000 },
        { text: 'Hold\u2026', start: 4000, end: 8000 },
        { text: 'Breathe out\u2026', start: 8000, end: 14000 }
    ];

    // ========================================
    // State
    // ========================================

    const content = document.getElementById('content');
    let currentView = 'landing';
    let revealTimers = [];
    let breathingInterval = null;
    let quietTimeout = null;

    // ========================================
    // Rendering Utilities
    // ========================================

    function clearTimers() {
        revealTimers.forEach(t => clearTimeout(t));
        revealTimers = [];
        if (breathingInterval) {
            clearInterval(breathingInterval);
            breathingInterval = null;
        }
        if (quietTimeout) {
            clearTimeout(quietTimeout);
            quietTimeout = null;
        }
    }

    function fadeTransition(renderFn) {
        content.classList.add('fade-out');
        setTimeout(function () {
            clearTimers();
            renderFn();
            window.scrollTo({ top: 0, behavior: 'auto' });
            // Small delay to let DOM settle before removing fade
            requestAnimationFrame(function () {
                content.classList.remove('fade-out');
            });
        }, 800);
    }

    function createElement(tag, className, innerHTML) {
        var el = document.createElement(tag);
        if (className) el.className = className;
        if (innerHTML !== undefined) el.innerHTML = innerHTML;
        return el;
    }

    // ========================================
    // Landing View
    // ========================================

    function renderLanding() {
        currentView = 'landing';
        content.innerHTML = '';
        content.style.opacity = '0';
        content.style.transition = 'opacity 1.2s ease';

        var landing = createElement('div', 'landing');

        var main = createElement('h1', 'landing-main',
            "You don't have to be anywhere else right now.");
        landing.appendChild(main);

        var sub = createElement('p', 'landing-sub',
            getTimeGreeting());
        landing.appendChild(sub);

        var daily = getDailyWord();
        var dailyWord = createElement('div', 'daily-word');
        dailyWord.appendChild(createElement('p', 'daily-word-text',
            '\u201c' + daily.text + '\u201d'));
        if (daily.ref) {
            dailyWord.appendChild(createElement('span', 'daily-word-ref',
                '\u2014 ' + daily.ref));
        }
        landing.appendChild(dailyWord);

        var cards = createElement('div', 'path-cards');

        PATHS.forEach(function (path, i) {
            var card = createElement('div', 'path-card', path.label);
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');
            card.setAttribute('aria-label', path.label);

            card.addEventListener('click', function () {
                openPath(path);
            });
            card.addEventListener('keydown', function (e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openPath(path);
                }
            });

            cards.appendChild(card);
        });

        landing.appendChild(cards);

        // Share prompt
        var sharePrompt = createElement('div', 'share-prompt');
        var shareBtn = createElement('button', 'share-link', 'Know someone who needs this?');
        var shareCopied = createElement('div', 'share-copied', 'Link copied');

        shareBtn.addEventListener('click', function () {
            if (navigator.share) {
                navigator.share({
                    title: 'Koinonia',
                    text: 'A quiet place to rest.',
                    url: window.location.href
                }).catch(function () {});
            } else {
                navigator.clipboard.writeText(window.location.href).then(function () {
                    shareCopied.classList.add('visible');
                    setTimeout(function () {
                        shareCopied.classList.remove('visible');
                    }, 2500);
                }).catch(function () {});
            }
        });

        sharePrompt.appendChild(shareBtn);
        sharePrompt.appendChild(shareCopied);
        landing.appendChild(sharePrompt);

        content.appendChild(landing);

        // Trigger fade-in
        requestAnimationFrame(function () {
            content.style.opacity = '1';
        });

        // Show cards after 4s
        setTimeout(function () {
            var allCards = cards.querySelectorAll('.path-card');
            allCards.forEach(function (card) {
                card.classList.add('visible');
            });
        }, 4000);
    }

    // ========================================
    // Path View (text paths)
    // ========================================

    function openPath(path) {
        if (path.isQuiet) {
            fadeTransition(function () { renderQuietPath(path); });
        } else {
            fadeTransition(function () { renderTextPath(path); });
        }
    }

    function renderTextPath(path) {
        currentView = 'path';
        content.innerHTML = '';

        // Back button
        var back = createElement('button', 'back-button', '\u2190 Back');
        back.addEventListener('click', function () {
            fadeTransition(renderLanding);
        });
        document.body.appendChild(back);

        var view = createElement('div', 'path-view');

        // Render blocks
        path.blocks.forEach(function (block, i) {
            var el;

            if (block.type === 'text') {
                el = createElement('div', 'path-block');
                el.appendChild(createElement('p', 'path-text', block.content));
            } else if (block.type === 'scripture') {
                el = createElement('div', 'path-block scripture-block');
                el.appendChild(createElement('p', 'scripture-text',
                    '\u201c' + block.content + '\u201d'));
                el.appendChild(createElement('span', 'scripture-ref',
                    '\u2014 ' + block.ref));
            } else if (block.type === 'breathing') {
                el = createElement('div', 'path-block');
                el.appendChild(createBreathingCircle());
            }

            view.appendChild(el);
        });

        // Closing section
        view.appendChild(createClosing());

        content.appendChild(view);

        // Reveal blocks with Intersection Observer + delay fallback
        revealBlocks(view);
    }

    function revealBlocks(container) {
        var blocks = container.querySelectorAll('.path-block, .closing-section');
        var revealed = new Set();

        // Intersection Observer for scroll-triggered reveals
        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting && !revealed.has(entry.target)) {
                        revealed.add(entry.target);
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.15,
                rootMargin: '0px 0px -40px 0px'
            });

            // Also reveal on timed delay as a fallback / initial sequence
            blocks.forEach(function (block, i) {
                observer.observe(block);

                // Auto-reveal with staggered delay
                var timer = setTimeout(function () {
                    if (!revealed.has(block)) {
                        revealed.add(block);
                        block.classList.add('revealed');
                        observer.unobserve(block);
                    }
                }, 800 + (i * 3000));

                revealTimers.push(timer);
            });
        } else {
            // Fallback: just use timers
            blocks.forEach(function (block, i) {
                var timer = setTimeout(function () {
                    block.classList.add('revealed');
                }, 800 + (i * 3000));
                revealTimers.push(timer);
            });
        }
    }

    // ========================================
    // Quiet Path (contemplative)
    // ========================================

    function renderQuietPath(path) {
        currentView = 'quiet';
        content.innerHTML = '';

        // Back button
        var back = createElement('button', 'back-button', '\u2190 Back');
        back.addEventListener('click', function () {
            clearTimers();
            fadeTransition(renderLanding);
        });
        document.body.appendChild(back);

        var view = createElement('div', 'quiet-view');

        var verseEl = createElement('p', 'quiet-verse');
        view.appendChild(verseEl);

        var refEl = createElement('p', 'quiet-ref');
        view.appendChild(refEl);

        // Breathing circle (hidden initially)
        var breathingWrap = createBreathingCircle();
        breathingWrap.style.opacity = '0';
        breathingWrap.style.transition = 'opacity 2s ease';
        view.appendChild(breathingWrap);

        // Closing below the breathing
        var closing = createClosing();
        closing.style.marginTop = '80px';
        view.appendChild(closing);

        content.appendChild(view);

        // Step through stages
        var stageIndex = 0;

        function showStage() {
            if (stageIndex < path.stages.length) {
                // Fade out current text
                verseEl.style.opacity = '0';

                // Fade out ref (it only shows on first stage)
                if (stageIndex > 0) {
                    refEl.style.opacity = '0';
                }

                setTimeout(function () {
                    verseEl.textContent = path.stages[stageIndex];

                    // Only show ref on first stage
                    if (stageIndex === 0) {
                        refEl.textContent = '\u2014 ' + path.ref;
                        refEl.style.transition = 'opacity 1.6s ease';
                        setTimeout(function () { refEl.style.opacity = '1'; }, 100);
                    } else {
                        // Clear ref text after it fades out
                        refEl.textContent = '';
                    }

                    verseEl.style.opacity = '1';
                    stageIndex++;

                    if (stageIndex < path.stages.length) {
                        quietTimeout = setTimeout(showStage, 8000);
                    } else {
                        // After last stage, show breathing circle
                        quietTimeout = setTimeout(function () {
                            breathingWrap.style.opacity = '1';
                            // Reveal closing
                            setTimeout(function () {
                                closing.classList.add('revealed');
                            }, 2000);
                        }, 8000);
                    }
                }, 800);
            }
        }

        // Start after a brief pause
        quietTimeout = setTimeout(function () {
            verseEl.style.transition = 'opacity 1.6s ease';
            showStage();
        }, 1200);
    }

    // ========================================
    // Breathing Circle
    // ========================================

    function createBreathingCircle() {
        var container = createElement('div', 'breathing-container');
        var circle = createElement('div', 'breathing-circle');
        var label = createElement('div', 'breathing-label');

        container.appendChild(circle);
        container.appendChild(label);

        // Sync label text with animation cycle
        var cycleLength = 14000;
        var startTime = Date.now();

        function updateLabel() {
            var elapsed = (Date.now() - startTime) % cycleLength;
            var text = '';

            for (var i = 0; i < BREATHING_LABELS.length; i++) {
                if (elapsed >= BREATHING_LABELS[i].start && elapsed < BREATHING_LABELS[i].end) {
                    text = BREATHING_LABELS[i].text;
                    break;
                }
            }

            label.textContent = text;
        }

        updateLabel();
        breathingInterval = setInterval(updateLabel, 200);

        return container;
    }

    // ========================================
    // Closing Section
    // ========================================

    function createClosing() {
        var section = createElement('div', 'closing-section');

        section.appendChild(createElement('p', 'closing-message',
            "This space isn't going anywhere. Come back whenever you need to."));

        var link = createElement('a', 'start-over', 'Start over');
        link.setAttribute('href', '#');
        link.addEventListener('click', function (e) {
            e.preventDefault();
            clearTimers();
            removeBackButton();
            fadeTransition(renderLanding);
        });

        section.appendChild(link);

        return section;
    }

    // ========================================
    // Cleanup helpers
    // ========================================

    function removeBackButton() {
        var existing = document.querySelector('.back-button');
        if (existing) existing.remove();
    }

    // Ensure back button is removed when returning to landing
    var originalRenderLanding = renderLanding;
    renderLanding = function () {
        removeBackButton();
        originalRenderLanding();
    };

    // ========================================
    // Initialize
    // ========================================

    renderLanding();

})();
