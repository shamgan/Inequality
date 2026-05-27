// App State Management
const state = {
    currentSectionIndex: 0,
    sections: ['intro', 'core-periphery', 'developed-developing', 'causes-solutions', 'segregation', 'quiz'],
    viewedSections: new Set(['intro']),
    progress: 0,
    
    // Quiz State
    quiz: {
        currentQuestionIndex: 0,
        score: 0,
        answeredQuestions: {}, // index -> { answered: boolean, isCorrect: boolean, isGraded: boolean }
    }
};

// Quiz Questions Data (directly from the presentation content)
const quizQuestions = [
    {
        type: 'open',
        badge: 'שאלה 1: השוואה ופתרון',
        question: 'ערוך השוואה בין אזור גלעין ושוליים של מדינות מתפתחות באמצעות שלושה מאפיינים עיקריים והצע פתרון אפשרי לצמצום הפער הקיים בכל אחד מהמאפיינים שציינת.',
        officialAnswer: `
            <table class="quiz-table">
                <thead>
                    <tr>
                        <th>התחום</th>
                        <th>כיצד מופיע בגלעין</th>
                        <th>כיצד מופיע בשוליים</th>
                        <th>הצעת פתרון לפער</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td><strong>תחומי עיסוק</strong></td>
                        <td>העיסוק הינו בעיקר במגזר השניוני והשלישוני (תעשייה ושירותים).</td>
                        <td>העיסוק הינו בעיקר במגזר הראשוני (חקלאות מסורתית).</td>
                        <td>פיתוח תעשיות נוספות בפריפריה ע"י חברות רב-לאומיות או עידוד חקלאות מודרנית במקביל להעלאת רמת החינוך.</td>
                    </tr>
                    <tr>
                        <td><strong>נגישות</strong></td>
                        <td>רמת נגישות גבוהה (כבישים, רשתות, תקשורת).</td>
                        <td>רמת נגישות נמוכה ותשתיות לקויות.</td>
                        <td>להקים ולשפר את התשתיות הפיזיות והטכנולוגיות הקיימות באזורי השוליים ולא רק בגלעין.</td>
                    </tr>
                    <tr>
                        <td><strong>שירות לאזרח</strong></td>
                        <td>ריבוי שירותים מוצעים וזמינים לאזרחים (חינוך, בריאות, פיננסים).</td>
                        <td>מיעוט שירותים מוצעים וזמינים לאזרחים.</td>
                        <td>על המדינה להקים מוסדות שירות לאזרחים בפריפריה (כגון הקמת בתי ספר מודרניים ובתי חולים) ולא לרכזם רק במרכז.</td>
                    </tr>
                </tbody>
            </table>
        `
    },
    {
        type: 'open',
        badge: 'שאלה 2: הגדרה',
        question: 'הסבר מהו "בידול מרחבי" וציין גורם אחד המביא להיווצרותו.',
        officialAnswer: `
            <p><strong>בידול מרחבי:</strong> הינו מצב בו קיים שוני או הבדל בין אזורים ומאפיינים במרחב, כגון הבחנה והפרדה של אוכלוסייה על בסיס דת, מוצא אתני, הכנסה או סגנון בנייה.</p>
            <p><strong>גורמים להיווצרות בידול מרחבי:</strong></p>
            <ul>
                <li><strong>הרצון להיות ביחד:</strong> רצון של אוכלוסייה בעלת מאפיינים דומים (כמו דת או מוצא) להתגורר יחד כדי לשמר תרבות, מוסדות דת וחיי קהילה.</li>
                <li><strong>אילוצים כלכליים:</strong> מיעוט אמצעים המכריח אוכלוסיות בעלות הכנסה נמוכה להתרכז באזורים זולים יותר, בעוד האוכלוסייה האמידה מתבדלת בשכונות יוקרה.</li>
            </ul>
        `
    },
    {
        type: 'choice',
        badge: 'שאלה 3: מושגים',
        question: 'מהו תהליך "אגלומרציה" ומדוע תהליך זה יכול לסייע לצמצם את אי השוויון המרחבי שקיים בין אזורי גלעין ושוליים?',
        options: [
            'תהליך שבו הממשלה מחליטה לפנות אוכלוסייה מאזורי ספר ולהעביר אותה באופן מרוכז לעיר הבירה כדי לחסוך בעלויות פיתוח.',
            'התקבצות מרחבית של אנשים, יישובים ופעילויות כלכליות, פוליטיות ותרבותיות לשם הפקת תועלת הדדית. תהליך זה יוצר מוקדי פיתוח חדשים בפריפריה ומאזן את השפעת הגלעין הראשי.',
            'תהליך של מעבר מחקלאות מודרנית עתירת ידע לחקלאות מסורתית בשל מחסור בכוח אדם מיומן באזורי השוליים.',
            'צפיפות מוגברת של בנייה ועליית מחירי קרקע באזורי הגלעין של המדינה כתוצאה מהגירה שלילית בפריפריה.'
        ],
        correctIndex: 1,
        explanation: 'אגלומרציה (התקבצות מרחבית) מתחילה לרוב בהקמת מפעל מסוים בפריפריה שאליו נמשכים מפעלים ויישובים נוספים להפקת תועלת הדדית. הדבר תורם להתפתחותו של "גלעין חדש" בשוליים ומסייע בצמצום הפערים מול הגלעין הראשי.'
    },
    {
        type: 'choice',
        badge: 'שאלה 4: מודל גיאוגרפי',
        question: 'על פי מודל מעגל העוני, אילו שני גורמים מביאים למצב של אי שוויון מרחבי בתוך מדינות מתפתחות, ומהי תוצאתם על תפרוסת האוכלוסייה?',
        options: [
            'שיפור נגישות הרפואה בפריפריה והוזלת קרקעות; התוצאה היא הגירה שלילית מהגלעין חזרה אל אזורי הספר.',
            'רמת פיתוח תעשייתי מהירה בגלעין והשקעת כספי סיוע בערים; התוצאה היא חיזוק הפריפריה ואיזון תפרוסת האוכלוסייה.',
            'ריבוי טבעי גבוה (במיוחד בכפרים) הגורם למצוקת קרקעות חקלאיות, וחוסר בהשכלה ומוסדות לימוד בפריפריה; התוצאה היא הגירה פנימית המונית אל אזורי הגלעין (העיר הראשה הצפופה) וזניחת הפריפריה.',
            'הטבות מס לתעשיינים ומענקי בנייה בערים הקטנות; התוצאה היא הקמת ערים חדשות והפחתת הצפיפות בגלעין.'
        ],
        correctIndex: 2,
        explanation: 'על פי מודל מעגל העוני במדינות מתפתחות, הריבוי הטבעי הגבוה יוצר מחסור בקרקע לחקלאות קיומית. המחסור בהשכלה מקשה על מציאת פתרונות מקומיים, מה שמוביל להגירה המונית לגלעין (קהיר למשל) ולנטישת הפריפריה.'
    },
    {
        type: 'open',
        badge: 'שאלה 5: הבנת תהליכים',
        question: 'הסבר מדוע לא ניתן לומר כי קיומו של תהליך האגלומרציה בפריפריה עלול להעצים את מצב האי שוויון הקיים בין אזורי גלעין ושוליים במדינות מתפתחות.',
        officialAnswer: `
            <p><strong>להפך, התהליך מצמצם את אי-השוויון!</strong></p>
            <p>תהליך האגלומרציה (הקמת מפעלים ויישובים סמוכים לצורך תועלת הדדית) מהווה <strong>זרז פיתוח משמעותי</strong> בפריפריה. הוא עוזר ומסייע רבות לתיעוש האזור, ליצירת מקומות עבודה חדשים ולשיפור הנגישות והשירותים. פיתוח זה מונע את הצורך של האוכלוסייה המקומית להגר אל הגלעין הראשי, ולכן הוא <strong>מסייע לצמצם את הפערים</strong> בין הגלעין לשוליים ולא להפך.</p>
        `
    },
    {
        type: 'open',
        badge: 'שאלה 6: פתרונות תקציביים',
        question: 'הצע שלושה פתרונות אפשריים לבעיית אי השוויון הקיימת במדינות מפותחות והסבר כיצד כל פתרון שהצעת יכול לסייע לצמצם את אי השוויון המרחבי הקיים במדינה.',
        officialAnswer: `
            <ul>
                <li><strong>הקמת ערים חדשות ומתוכננות בפריפריה:</strong> דבר המונע את ריכוז האוכלוסייה בערים הגדולות בגלעין ומייצר אלטרנטיבות מגורים ותעסוקה איכותיות.</li>
                <li><strong>השקעה מסיבית בתשתיות, חינוך ושירותים ציבוריים בפריפריה:</strong> שיפור רמת בתי הספר, הקמת שלוחות של אוניברסיטאות, בניית בתי חולים מתקדמים, וחיבור תחבורתי מהיר (כבישים מהירים ורכבות) המעלים את רמת החיים בפריפריה לרמה הדומה לזו שבגלעין.</li>
                <li><strong>הוזלת עלויות הקרקע ומתן הטבות כלכליות:</strong> סבסוד קרקעות לבנייה, הענקת הקלות במס (הטבות מס הכנסה לתושבי פריפריה) ומענקים למפעלים וחברות הייטק העוברות לפריפריה, מה שמעודד משיכת אוכלוסייה חזקה ועסקים מחוץ לגלעין.</li>
            </ul>
        `
    },
    {
        type: 'choice',
        badge: 'שאלה 7: אתגר וסיכום',
        question: 'שאלת אתגר לסיום: האם החברות הרב-לאומיות מעצימות או מחלישות את מצב אי-השוויון המרחבי הקיים בתוך מדינות מתפתחות ומדוע?',
        options: [
            'הן מחלישות אותו בלבד, כיוון שהן תמיד מתמקדות באזורי הפריפריה הנידחים ביותר כדי לספק עבודה למעמדות הנמוכים.',
            'הן אינן משפיעות כלל על המרחב הפנימי, אלא רק מייצאות חומרי גלם החוצה מהמדינה ללא השלכות חברתיות.',
            'יש להן השפעה כפולה: מצד אחד, הן עשויות לסייע לצמצום הפער אם הממשלה תנתב אותן להקמת מפעלי תעשייה בפריפריה (כפי שהוצע בפתרונות). מצד שני, ללא התערבות, הן נוטות להתרכז באזור הגלעין (שם יש תשתיות טובות, נמלים וכוח אדם מיומן), ובכך הן מעצימות את כוחו של הגלעין ומגדילות את הפערים.',
            'הן מעצימות את אי-השוויון באופן מוחלט מכיוון שהן הורסות את החקלאות המודרנית במדינות המפותחות.'
        ],
        correctIndex: 2,
        explanation: 'לחברות רב-לאומיות יש תפקיד מורכב. הן מחפשות רווחיות ויעילות, ולכן נוטות להשקיע בגלעין המפותח (כבישים, נגישות, מוסדות שלטון). יחד עם זאת, הכוונת השקעות ממשלתית נכונה המעודדת אותן לפעול בפריפריה יכולה לשמש מנוף כלכלי אדיר לצמצום אי-השוויון.'
    }
];

// Egypt Interactive Detail Handler
function showEgyptDetail(type) {
    const detailContent = document.getElementById('egypt-detail-content');
    const tabs = document.querySelectorAll('.egypt-comparison .tab-btn');
    
    // Toggle Active tab button
    tabs.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    if (type === 'core') {
        detailContent.innerHTML = `
            <h4>אזור הגלעין של מצרים (קהיר ואזור הדלתא)</h4>
            <p>הדלתא של הנילוס ועיר הבירה קהיר מהוות את הלב הפועם של מצרים. זהו אזור צפוף מאוד, שבו מרוכזים כל משרדי הממשלה, מרכזי העסקים הגדולים, האוניברסיטאות וחיי התרבות. הפיתוח כאן מהיר ביותר ומחירי הקרקע בשמיים.</p>
        `;
    } else {
        detailContent.innerHTML = `
            <h4>אזור השוליים של מצרים (הפריפריה המדברית והחקלאית)</h4>
            <p>אזורי השוליים של מצרים כוללים את המדבר המערבי, מדבר סיני והאזורים הכפריים המרוחקים מהנילוס. אלו אזורים דלילי אוכלוסין ותשתיות. הכלכלה כאן מבוססת בעיקר על חקלאות מסורתית דלת פריון, הנגישות נמוכה מאוד, ורמת החיים נמוכה משמעותית ביחס לקהיר.</p>
        `;
    }
}

// Interactive Cycle of Poverty Handler
function showCycleStage(stageNum) {
    const items = document.querySelectorAll('.cycle-stage-item');
    const title = document.getElementById('cycle-title');
    const desc = document.getElementById('cycle-desc');
    const img = document.getElementById('cycle-image');
    
    // Toggle active list item
    items.forEach((item, index) => {
        if (index === stageNum - 1) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    
    // Update contents based on stage
    switch(stageNum) {
        case 1:
            title.textContent = 'שלב 1: ריבוי טבעי גבוה וחוסר השכלה';
            desc.textContent = 'בפריפריה של המדינות המתפתחות (בעיקר בכפרים), הריבוי הטבעי גבוה מאוד. משפחות גדולות מתקשות לכלכל את עצמן. בנוסף, רמת החינוך וההשכלה נמוכה ביותר ואין גישה לבתי ספר איכותיים, מה שחוסם מוביליות חברתית.';
            img.src = 'assets/images/image10.png';
            img.alt = 'תחילת מעגל העוני';
            break;
        case 2:
            title.textContent = 'שלב 2: מחסור בקרקע חקלאית ומצוקה כלכלית';
            desc.textContent = 'הגידול המהיר באוכלוסייה יוצר תחרות ומחסור גובר בקרקעות ראויות לעיבוד חקלאי. המשפחות נקלעות למצוקת קיום, כאשר חקלאות מסורתית פשוטה אינה מסוגלת לכלכל את הדור הצעיר הגדל.';
            img.src = 'assets/images/image2.jpg'; // Shows overall cycle
            img.alt = 'מעגל העוני המרחבי';
            break;
        case 3:
            title.textContent = 'שלב 3: הגירה המונית לעיר הראשה (הגלעין)';
            desc.textContent = 'מכיוון שאין עבודה או השכלה בשוליים, הצעירים נוטשים את הפריפריה ומהגרים בהמוניהם לעיר הבירה/הראשה המרכזית (תהליך עיור מהיר ולא מבוקר). הדבר מוביל לצפיפות ענק בגלעין, הקמת שכונות עוני (סלאמס) וזניחה מוחלטת של אזורי השוליים.';
            img.src = 'assets/images/image2.jpg';
            img.alt = 'מעגל העוני והגירה לגלעין';
            break;
        case 4:
            title.textContent = 'שלב 4 (הפתרון): שבירת מעגל העוני';
            desc.textContent = 'כדי לעצור את המעגל, על המדינה להפנות השקעות מתוכננות לפריפריה: להקים בתי ספר ותיכונים מקצועיים, לספק שירותי בריאות, ולפתח מוקדי תעסוקה מקומיים ותשתיות תחבורה, שימנעו את הצורך להגר לערים הגדולות.';
            img.src = 'assets/images/image2.jpg';
            img.alt = 'שבירת מעגל העוני והפתרונות';
            break;
    }
}

// Reveal/Hide Q&A Cards answers
function toggleAnswer(btn) {
    const answerDiv = btn.nextElementSibling;
    if (answerDiv.classList.contains('hidden')) {
        answerDiv.classList.remove('hidden');
        btn.textContent = 'הסתר תשובה ❌';
    } else {
        answerDiv.classList.add('hidden');
        btn.textContent = 'חשוף תשובה 💡';
    }
}

// Main Application Logic
document.addEventListener('DOMContentLoaded', () => {
    // Navigation items
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const footerDotsContainer = document.getElementById('footer-dots');
    
    // Mobile DOM elements
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    
    // Quiz DOM elements
    const quizCard = document.getElementById('quiz-card');
    const quizCompletedCard = document.getElementById('quiz-completed-card');
    const quizQuestionText = document.getElementById('quiz-question-text');
    const quizQuestionType = document.getElementById('quiz-question-type');
    const quizOptionsGroup = document.getElementById('quiz-options-group');
    const quizOpenResponseArea = document.getElementById('quiz-open-response-area');
    const quizUserInput = document.getElementById('quiz-user-input');
    const quizShowAnswerBtn = document.getElementById('quiz-show-answer-btn');
    const quizNextQuestionBtn = document.getElementById('quiz-next-question-btn');
    const quizFeedbackPanel = document.getElementById('quiz-feedback-panel');
    const quizOfficialAnswerText = document.getElementById('quiz-official-answer-text');
    const selfGradingButtons = document.getElementById('self-grading-buttons');
    const quizQuestionCounter = document.getElementById('quiz-question-counter');
    const quizScoreCounter = document.getElementById('quiz-score-counter');
    const quizProgressFill = document.getElementById('quiz-progress-fill');
    const finalScoreText = document.getElementById('final-score');

    // Build Footer Dots
    state.sections.forEach((section, index) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => navigateToSection(index));
        footerDotsContainer.appendChild(dot);
    });

    // Update progress tracker
    function updateProgress() {
        const total = state.sections.length;
        const viewed = state.viewedSections.size;
        const percent = Math.round((viewed / total) * 100);
        state.progress = percent;
        
        // Update Desktop Sidebar progress
        document.getElementById('progress-percent').textContent = `${percent}%`;
        document.getElementById('progress-bar-fill').style.width = `${percent}%`;
        
        // Update Mobile circular progress
        document.getElementById('mobile-progress-text').textContent = `${percent}%`;
        const dashArrayVal = `${percent}, 100`;
        document.getElementById('progress-circle-path').setAttribute('stroke-dasharray', dashArrayVal);
    }

    // Toggle Content Sections
    function navigateToSection(index) {
        if (index < 0 || index >= state.sections.length) return;
        
        // Update active index
        state.currentSectionIndex = index;
        const activeSectionName = state.sections[index];
        
        // Track viewed sections
        state.viewedSections.add(activeSectionName);
        updateProgress();

        // Update nav items UI
        navItems.forEach((btn, i) => {
            if (i === index) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update section divs
        sections.forEach(section => {
            section.classList.remove('active');
            if (section.id === `section-${activeSectionName}`) {
                section.classList.add('active');
            }
        });

        // Update dots UI
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, i) => {
            if (i === index) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });

        // Toggle back/next button states
        prevBtn.disabled = index === 0;
        if (index === state.sections.length - 1) {
            nextBtn.textContent = 'שאלון תרגול 📝';
        } else {
            nextBtn.textContent = 'פרק הבא ➡️';
        }
        
        // Scroll content area back to top
        document.querySelector('.content-wrapper').scrollTop = 0;
        
        // Close mobile drawer on navigation
        closeMobileSidebar();
        
        // If entering quiz section, load active quiz question
        if (activeSectionName === 'quiz') {
            loadQuizQuestion();
        }
    }

    // Next/Prev Buttons event listeners
    prevBtn.addEventListener('click', () => {
        navigateToSection(state.currentSectionIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
        if (state.currentSectionIndex === state.sections.length - 1) {
            // If already on quiz, focus on quiz
            document.getElementById('section-quiz').scrollIntoView({ behavior: 'smooth' });
        } else {
            navigateToSection(state.currentSectionIndex + 1);
        }
    });

    // Sidebar navigation event listeners
    navItems.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            navigateToSection(index);
        });
    });

    // Mobile sidebar toggle handlers
    function openMobileSidebar() {
        sidebar.classList.add('open');
        sidebarOverlay.classList.add('open');
    }

    function closeMobileSidebar() {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('open');
    }

    menuToggle.addEventListener('click', openMobileSidebar);
    sidebarOverlay.addEventListener('click', closeMobileSidebar);

    // Concept Comparison Tabs Handler
    const compTabBtns = document.querySelectorAll('.comp-tab-btn');
    compTabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tabsContainer = e.target.closest('.comparison-tabs');
            const targetTab = e.target.getAttribute('data-tab');
            
            // Toggle buttons in the same container
            tabsContainer.querySelectorAll('.comp-tab-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            // Toggle content panes in the same container
            tabsContainer.querySelectorAll('.comp-tab-content').forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === `tab-${targetTab}`) {
                    pane.classList.add('active');
                }
            });
        });
    });

    // Flashcard Flip Click Trigger
    const flashcards = document.querySelectorAll('.flashcard');
    flashcards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });

    // Global Exposure of Local Interactive functions
    window.showEgyptDetail = showEgyptDetail;
    window.showCycleStage = showCycleStage;
    window.toggleAnswer = toggleAnswer;

    // --- QUIZ LOGIC AND SYSTEM ---
    function loadQuizQuestion() {
        const qIndex = state.quiz.currentQuestionIndex;
        const q = quizQuestions[qIndex];
        
        // Reset inputs and UI
        quizUserInput.value = '';
        quizFeedbackPanel.classList.add('hidden');
        quizShowAnswerBtn.disabled = false;
        quizShowAnswerBtn.textContent = q.type === 'open' ? 'הצג תשובה רשמית 📖' : 'בדוק תשובה 🔍';
        quizNextQuestionBtn.textContent = qIndex === quizQuestions.length - 1 ? 'סיום התרגול 🎓' : 'השאלה הבאה ⬅️';
        
        // Progress indicators
        quizQuestionCounter.textContent = `שאלה ${qIndex + 1} מתוך ${quizQuestions.length}`;
        quizScoreCounter.textContent = `ניקוד: ${state.quiz.score}`;
        quizProgressFill.style.width = `${((qIndex + 1) / quizQuestions.length) * 100}%`;
        
        // Set question text and type
        quizQuestionText.textContent = q.question;
        quizQuestionType.textContent = q.type === 'open' ? 'שאלה פתוחה / השוואה' : 'שאלה אמריקאית (בחירה מרובה)';
        
        // Set visibility based on question type
        if (q.type === 'open') {
            quizOpenResponseArea.style.display = 'flex';
            quizOptionsGroup.style.display = 'none';
            quizOfficialAnswerText.innerHTML = q.officialAnswer;
            selfGradingButtons.classList.remove('hidden');
        } else {
            quizOpenResponseArea.style.display = 'none';
            quizOptionsGroup.style.display = 'flex';
            selfGradingButtons.classList.add('hidden');
            
            // Build Multiple Choice options dynamically
            quizOptionsGroup.innerHTML = '';
            q.options.forEach((optText, oIdx) => {
                const optDiv = document.createElement('div');
                optDiv.classList.add('quiz-option');
                optDiv.innerHTML = `
                    <span class="option-marker">${String.fromCharCode(65 + oIdx)}</span>
                    <span class="option-text">${optText}</span>
                `;
                optDiv.addEventListener('click', () => selectQuizOption(oIdx));
                quizOptionsGroup.appendChild(optDiv);
            });
        }
        
        // Check if question has already been answered previously
        if (state.quiz.answeredQuestions[qIndex]) {
            const answeredState = state.quiz.answeredQuestions[qIndex];
            quizShowAnswerBtn.disabled = true;
            
            if (q.type === 'open') {
                quizFeedbackPanel.classList.remove('hidden');
                selfGradingButtons.classList.add('hidden');
            } else {
                // Highlight options
                const options = quizOptionsGroup.querySelectorAll('.quiz-option');
                options.forEach((opt, oIdx) => {
                    if (oIdx === q.correctIndex) {
                        opt.classList.add('correct');
                    } else if (oIdx === answeredState.selectedIdx) {
                        opt.classList.add('incorrect');
                    }
                });
                
                quizFeedbackPanel.classList.remove('hidden');
                quizOfficialAnswerText.innerHTML = `
                    <p class="color-success"><strong>הסבר הגיאוגרף:</strong></p>
                    <p>${q.explanation}</p>
                `;
            }
        }
    }

    let selectedOptionIdx = -1;
    function selectQuizOption(idx) {
        // If already answered, do nothing
        if (state.quiz.answeredQuestions[state.quiz.currentQuestionIndex]) return;
        
        selectedOptionIdx = idx;
        const options = quizOptionsGroup.querySelectorAll('.quiz-option');
        options.forEach((opt, oIdx) => {
            if (oIdx === idx) {
                opt.classList.add('selected');
            } else {
                opt.classList.remove('selected');
            }
        });
    }

    // Grade open-ended answers manually
    window.gradeUserAnswer = function(isCorrect) {
        const qIndex = state.quiz.currentQuestionIndex;
        if (state.quiz.answeredQuestions[qIndex]) return; // Avoid double grading
        
        if (isCorrect) {
            state.quiz.score += 15; // 15 points per open question (6 open/choice questions + 1 final)
            if (state.quiz.score > 100) state.quiz.score = 100;
        }
        
        // Mark as answered
        state.quiz.answeredQuestions[qIndex] = {
            answered: true,
            isCorrect: isCorrect,
            isGraded: true
        };
        
        quizScoreCounter.textContent = `ניקוד: ${state.quiz.score}`;
        selfGradingButtons.classList.add('hidden');
        
        // Show next button highlight
        quizNextQuestionBtn.focus();
    };

    // Main Check/Show Answer Button handler
    quizShowAnswerBtn.addEventListener('click', () => {
        const qIndex = state.quiz.currentQuestionIndex;
        const q = quizQuestions[qIndex];
        
        if (state.quiz.answeredQuestions[qIndex]) return;
        
        if (q.type === 'open') {
            // For open questions, show the teacher explanation panel and let user self-grade
            quizFeedbackPanel.classList.remove('hidden');
            quizShowAnswerBtn.disabled = true;
        } else {
            // For multiple choice
            if (selectedOptionIdx === -1) {
                alert('אנא בחרו באחת האפשרויות לפני הבדיקה!');
                return;
            }
            
            const isCorrect = selectedOptionIdx === q.correctIndex;
            if (isCorrect) {
                state.quiz.score += 14; // 14 points per choice question
                if (qIndex === 6) state.quiz.score = 100; // Force exact 100 on final challenge question correct
            }
            
            state.quiz.answeredQuestions[qIndex] = {
                answered: true,
                isCorrect: isCorrect,
                selectedIdx: selectedOptionIdx,
                isGraded: true
            };
            
            // Highlight option cards
            const options = quizOptionsGroup.querySelectorAll('.quiz-option');
            options.forEach((opt, oIdx) => {
                opt.classList.remove('selected');
                if (oIdx === q.correctIndex) {
                    opt.classList.add('correct');
                } else if (oIdx === selectedOptionIdx) {
                    opt.classList.add('incorrect');
                }
            });
            
            // Update UI
            quizScoreCounter.textContent = `ניקוד: ${state.quiz.score}`;
            quizShowAnswerBtn.disabled = true;
            
            // Show explanation panel
            quizFeedbackPanel.classList.remove('hidden');
            quizOfficialAnswerText.innerHTML = `
                <p><strong>${isCorrect ? '✅ כל הכבוד! תשובה נכונה.' : '❌ אופס, זו לא התשובה הנכונה.'}</strong></p>
                <p class="highlight-text"><strong>הסבר הגיאוגרף:</strong> ${q.explanation}</p>
            `;
        }
    });

    // Next Question Button handler
    quizNextQuestionBtn.addEventListener('click', () => {
        const qIndex = state.quiz.currentQuestionIndex;
        
        // Warn if they didn't check the answer
        if (!state.quiz.answeredQuestions[qIndex]) {
            const confirmNext = confirm('טרם בדקת את התשובה לשאלה זו. האם לעבור לשאלה הבאה בכל זאת? (לא יינתן ניקוד)');
            if (!confirmNext) return;
            
            // Mark as answered with false
            state.quiz.answeredQuestions[qIndex] = {
                answered: true,
                isCorrect: false,
                isGraded: true
            };
        }
        
        if (qIndex < quizQuestions.length - 1) {
            state.quiz.currentQuestionIndex++;
            selectedOptionIdx = -1;
            loadQuizQuestion();
        } else {
            // End of Quiz - Show completed state
            quizCard.classList.add('hidden');
            quizCompletedCard.classList.remove('hidden');
            finalScoreText.textContent = state.quiz.score;
            
            // Scroll to completed section
            quizCompletedCard.scrollIntoView({ behavior: 'smooth' });
        }
    });

    // Restart Quiz Function
    window.restartQuiz = function() {
        state.quiz.currentQuestionIndex = 0;
        state.quiz.score = 0;
        state.quiz.answeredQuestions = {};
        selectedOptionIdx = -1;
        
        quizCompletedCard.classList.add('hidden');
        quizCard.classList.remove('hidden');
        loadQuizQuestion();
    };

    // Initial setup calls
    updateProgress();
});
