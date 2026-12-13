const courses = {

    Beginner: {

        icon: '&#9749;',

        description: 'Start here and build your Java foundation.',

        accent: 'beginner',

        goals: [

            'Understand the Java programming structure',

            'Use variables and basic data types',

            'Write control statements and loops',

            'Create reusable methods and solve simple problems',

            'Recognize how arrays and OOP organize code'

        ],

        books: [

            ['Welcome to Java', 'Java is a reliable programming language used to build apps, games, websites, and software systems. Programs are organized into classes, methods carry out actions, and variables store values. The Java Virtual Machine lets the same program run on different devices.', 'Java gives programs a clear structure. A class holds code, the main method starts execution, and the JVM helps Java stay portable.', 'Understand the Java structure and write a first Hello Java program.'],

            ['Variables & Data Types', 'Variables are named containers for values while a program runs. Java types include int for whole numbers, double for decimals, boolean for true or false, char for one character, and String for text. Explicit types make programs predictable.', 'Choose a type that matches the value you need to store. A correct type prevents many mistakes before the program runs.', 'Declare variables and choose suitable data types for simple programs.'],

            ['Conditions & Loops', 'Conditions let a program make decisions with if and else. Loops repeat work without copying the same code. A for loop is useful for a known number of repeats, while a while loop continues while a condition is true.', 'Conditions help code decide. Loops help code repeat. Together they create useful program logic.', 'Use if statements, for loops, and while loops to solve small logic problems.'],

            ['Methods & Functions', 'A method is a reusable block of code for one task. It can receive parameters and return a result. Methods reduce repetition and make programs easier to read, test, and maintain.', 'A well-named method hides complicated steps and gives the rest of the program a simple action to call.', 'Create methods with parameters and return values.'],

            ['Arrays & Intro to OOP', 'An array stores several related values under one variable. Each item has an index. Object-Oriented Programming organizes code around objects, which combine data and behavior, using classes as blueprints.', 'Arrays organize collections. Classes organize larger ideas. Both help programs grow without becoming confusing.', 'Store collections of values and describe a simple object with a class.']

        ],

        tasks: [

            'Create a Java program that prints your name and favorite color.',

            'Ask for two numbers and print their sum.',

            'Create a loop that prints numbers 1 to 10.',

            'Build a method that returns the area of a rectangle.',

            'Create an array with 5 student names and print them one by one.'

        ],

        quiz: [

            ['What does JVM stand for?', ['Java Virtual Machine', 'Java Version Manager', 'Java Value Module', 'Java Visual Memory'], 0],

            ['Which keyword declares a class?', ['class', 'function', 'struct', 'object'], 0],

            ['Which type stores true or false?', ['int', 'double', 'boolean', 'char'], 2],

            ['What is the output of 5 + 3?', ['8', '53', '2', '5'], 0],

            ['Which statement checks a condition?', ['for', 'if', 'print', 'class'], 1],

            ['A while loop repeats while the condition is...', ['false', 'true', 'zero', 'null'], 1],

            ['Which symbol is used for assignment?', ['==', '=', '+=', '&&'], 1],

            ['What is a method used for?', ['Create a class', 'Store data', 'Write reusable code', 'Declare variables'], 2],

            ['What is an array used for?', ['Print text', 'Store a collection of values', 'Compare strings', 'Create loops'], 1],

            ['What is OOP?', ['Only One Program', 'Object-Oriented Programming', 'Open Operating Platform', 'Output Order Process'], 1]

        ]

    },

    Intermediate: {

        icon: '&#9881;',

        description: 'Take your Java knowledge to the next phase.',

        accent: 'intermediate',

        goals: ['Model real situations using classes and objects', 'Reuse code through inheritance and polymorphism', 'Protect data with encapsulation', 'Store and manage data with collections', 'Handle runtime errors with proper exception handling'],

        books: [

            ['Classes & Objects', 'A class is a blueprint and an object is a real instance created from it. Classes describe data and actions, while objects hold actual values in memory. Constructors help create objects with useful starting data.', 'Classes describe the design. Objects are the working things created from that design.', 'Create classes, constructors, fields, and objects.'],

            ['Inheritance', 'Inheritance lets a child class reuse fields and methods from a parent class. It reduces repeated code and creates a clear relationship, such as Dog extending Animal.', 'Inheritance is useful when one idea is a more specific version of another idea.', 'Build a parent class and extend it with a child class.'],

            ['Encapsulation', 'Encapsulation protects class data by keeping fields private and exposing controlled methods such as getters and setters. Validation can stop invalid values from entering an object.', 'A class should protect its own data and decide how that data can change.', 'Use private fields and methods that safely read or update them.'],

            ['Polymorphism', 'Polymorphism means one method name can behave differently depending on the object using it. Overriding and interfaces let programs work flexibly with related object types.', 'Common behavior can have different implementations. That makes larger systems easier to extend.', 'Demonstrate method overriding and a simple interface.'],

            ['Collections & Exceptions', 'Collections store groups of data. ArrayList is useful for ordered lists, while HashMap stores key-value pairs. Exceptions are runtime problems managed with try, catch, and finally so the whole app does not crash.', 'Choose a collection based on how you need to access data, and handle expected errors deliberately.', 'Use ArrayList, HashMap, and try-catch in a practical program.']

        ],

        tasks: ['Create a Student class with name, age, and grade fields.', 'Write a program with inheritance using Animal and Dog classes.', 'Use an ArrayList to store and print 5 product names.', 'Create a try-catch block that handles invalid input.', 'Build a program that demonstrates method overriding.'],

        quiz: [

            ['What is a constructor used for?', ['Print output', 'Initialize an object', 'Create a loop', 'Store a variable'], 1],

            ['Which keyword supports inheritance?', ['implements', 'extends', 'inherits', 'new'], 1],

            ['What does encapsulation help with?', ['Code reuse', 'Data protection', 'Looping', 'Printing'], 1],

            ['Which collection stores unique keys?', ['ArrayList', 'HashMap', 'String', 'Scanner'], 1],

            ['How do you handle runtime errors?', ['Loops', 'Exceptions', 'Arrays', 'Variables'], 1],

            ['What does polymorphism allow?', ['One method only', 'Same name with different behavior', 'Only static methods', 'No inheritance'], 1],

            ['What is an interface?', ['A class with body', 'A blueprint with abstract methods', 'A variable', 'A loop'], 1],

            ['Which keyword accesses a superclass?', ['this', 'super', 'new', 'static'], 1],

            ['ArrayList belongs to which package?', ['java.io', 'java.util', 'java.lang', 'java.net'], 1],

            ['What is a getter for?', ['Modify fields', 'Read field values', 'Create loops', 'Run main'], 1]

        ]

    },

    Expert: {

        icon: '&#9733;',

        description: 'Master Java with advanced problem-solving and real systems.',

        accent: 'expert',

        goals: ['Design larger systems using abstraction and interfaces', 'Work with files and persistent data', 'Build responsive apps with threads', 'Choose the best collection for performance and logic', 'Debug, test, and deliver real-world Java projects'],

        books: [

            ['Advanced OOP', 'Abstraction hides unnecessary details and focuses on important behavior. Interfaces define what a class must do, while design patterns offer common solutions to repeated architecture problems.', 'Advanced OOP keeps large codebases flexible by separating what a component does from how it does it.', 'Use abstraction, interfaces, and professional object design.'],

            ['File Handling', 'File handling lets programs read and save information such as reports, logs, settings, and student data. Java provides File, Scanner, FileReader, and FileWriter for file input and output.', 'Files make an application practical because information can remain available after the program closes.', 'Read from and write to a file safely.'],

            ['Multithreading', 'Multithreading lets Java run more than one task at a time. It can improve responsiveness, but shared data can create race conditions. Synchronization protects shared information.', 'Threads are powerful, but shared data needs clear rules so tasks do not interfere with one another.', 'Run independent tasks and identify why synchronization matters.'],

            ['Java Collections Deep Dive', 'Lists, sets, maps, and queues manage groups of data in different ways. ArrayList is ordered, HashSet stores unique values, and HashMap provides key-based lookup. Choosing well improves clarity and performance.', 'The best collection depends on the question your program needs to answer quickly.', 'Compare collections and choose one for a real feature.'],

            ['Debugging & Real Projects', 'Debugging means finding and fixing problems through stack traces, careful tests, printed values, and smaller experiments. Real projects combine design, testing, data structures, persistence, and readable code.', 'A finished project is not only code that runs; it is code that can be tested, understood, and improved.', 'Debug a program and plan a small complete Java project.']

        ],

        tasks: ['Build a Java app that writes student scores to a file.', 'Create a multithreaded program that prints numbers and names concurrently.', 'Use HashSet and HashMap to track students and grades.', 'Design a mini library system using classes, interfaces, and file storage.', 'Debug and improve a broken Java program.'],

        quiz: [

            ['What is abstraction?', ['Hiding implementation details', 'Printing values', 'Creating loops', 'Adding variables'], 0],

            ['Which class is commonly used for file reading?', ['Scanner', 'Math', 'StringBuilder', 'ArrayList'], 0],

            ['What is a thread?', ['A small variable', 'A separate path of execution', 'A package', 'A method'], 1],

            ['Which collection stores unique values?', ['HashSet', 'ArrayList', 'HashMap', 'String'], 0],

            ['Why use synchronized methods?', ['Increase speed', 'Protect shared data', 'Print output', 'Create classes'], 1],

            ['What is a lambda expression used for?', ['File input', 'Functional interfaces', 'Classes', 'Loops'], 1],

            ['Which interface is used for sorting?', ['Comparable', 'Runnable', 'Set', 'List'], 0],

            ['What is a design pattern for?', ['Slower code', 'Common design problems', 'Hiding variables', 'Breaking programs'], 1],

            ['What is debugging?', ['Writing files', 'Finding and fixing code errors', 'Creating arrays', 'Compiling'], 1],

            ['Which is a real-world Java project?', ['Calculator', 'Text editor', 'Student portal', 'All of the above'], 3]

        ]

    }

};



const codeExamples = {

    Beginner: [

        'public class HelloJava {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}',

        'String student = "Mina";\nint lessonsCompleted = 3;\ndouble average = 92.5;\nboolean isReady = true;\n\nSystem.out.println(student + " completed " + lessonsCompleted + " lessons.");',

        'int score = 82;\nif (score >= 70) {\n    System.out.println("Pass");\n} else {\n    System.out.println("Try again");\n}\n\nfor (int number = 1; number <= 3; number++) {\n    System.out.println(number);\n}',

        'static int add(int first, int second) {\n    return first + second;\n}\n\npublic static void main(String[] args) {\n    System.out.println(add(4, 6));\n}',

        'String[] names = {"Ava", "Noah", "Mina"};\nfor (String name : names) {\n    System.out.println(name);\n}\n\nclass Student {\n    String name;\n}',

    ],

    Intermediate: [

        'class Student {\n    private final String name;\n\n    Student(String name) {\n        this.name = name;\n    }\n\n    String getName() {\n        return name;\n    }\n}',

        'class Animal {\n    void speak() {\n        System.out.println("Some sound");\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    void speak() {\n        System.out.println("Bark");\n    }\n}',

        'class Account {\n    private double balance;\n\n    void deposit(double amount) {\n        if (amount > 0) {\n            balance += amount;\n        }\n    }\n\n    double getBalance() {\n        return balance;\n    }\n}',

        'interface Drawable {\n    void draw();\n}\n\nclass Circle implements Drawable {\n    @Override\n    public void draw() {\n        System.out.println("Drawing a circle");\n    }\n}',

        'import java.util.ArrayList;\n\nArrayList<String> names = new ArrayList<>();\nnames.add("Ava");\nnames.add("Noah");\n\nfor (String name : names) {\n    System.out.println(name);\n}',

    ],

    Expert: [

        'interface PaymentMethod {\n    boolean pay(double amount);\n}\n\nclass CardPayment implements PaymentMethod {\n    @Override\n    public boolean pay(double amount) {\n        return amount > 0;\n    }\n}',

        'import java.io.IOException;\nimport java.nio.file.Files;\nimport java.nio.file.Path;\n\nPath file = Path.of("notes.txt");\nFiles.writeString(file, "Keep learning Java");\nString notes = Files.readString(file);\nSystem.out.println(notes);',

        'Thread firstTask = new Thread(() -> System.out.println("Task one"));\nThread secondTask = new Thread(() -> System.out.println("Task two"));\n\nfirstTask.start();\nsecondTask.start();',

        'import java.util.HashMap;\nimport java.util.HashSet;\n\nHashSet<String> tags = new HashSet<>();\ntags.add("java");\n\nHashMap<String, Integer> scores = new HashMap<>();\nscores.put("Ava", 95);\nSystem.out.println(scores.get("Ava"));',

        'int total = 0;\nfor (int score : new int[]{4, 5, 6}) {\n    total += score;\n}\n\nif (total != 15) {\n    throw new IllegalStateException("Unexpected total: " + total);\n}\nSystem.out.println("Check passed");',

    ]

};



function escapeHtml(value) {

    return value.replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);

}



function javaExampleMarkup(courseName, bookIndex) {

    const code = codeExamples[courseName]?.[bookIndex];

    if (!code) return '';

    return `<section class="example-panel"><div class="example-heading"><h3>Java example</h3><div class="example-actions"><button class="example-copy" type="button" data-copy-example>Copy code</button><button class="example-copy" type="button" data-reset-example>Reset</button></div></div><textarea class="code-editor" rows="${Math.max(6, code.split('\n').length)}" aria-label="Editable Java code example" spellcheck="false" data-code-editor>${escapeHtml(code)}</textarea></section>`;

}



function readStoredObject(key) {

    try {

        const stored = JSON.parse(localStorage.getItem(key) || '{}');

        return stored && typeof stored === 'object' && !Array.isArray(stored) ? stored : {};

    } catch (error) {

        return {};

    }

}



function writeStoredObject(key, value) {

    try {

        localStorage.setItem(key, JSON.stringify(value));

    } catch (error) {

    }

}



const state = {

    view: 'home',

    course: null,

    book: 0,

    read: readStoredObject('jcad-read'),

    scores: readStoredObject('jcad-scores'),

    tasks: readStoredObject('jcad-verified-tasks'),

    drafts: readStoredObject('jcad-drafts'),

    currentUser: null,

    userProgress: {},

};

const main = document.getElementById('mainContent');

const modalBackdrop = document.getElementById('modalBackdrop');

const modalContent = document.getElementById('modalContent');

const toast = document.getElementById('toast');

const themeToggle = document.getElementById('themeToggle');

const themeIcon = document.getElementById('themeIcon');

const supabaseClient = window.JCAD_SUPABASE_URL && window.JCAD_SUPABASE_ANON_KEY && window.supabase
    ? window.supabase.createClient(window.JCAD_SUPABASE_URL, window.JCAD_SUPABASE_ANON_KEY)
    : null;

function localAccountKey(username) {
    return username.trim().toLowerCase();
}

function validUsername(username) {
    return /^[a-zA-Z0-9_]{3,20}$/.test(username);
}

function progressKey(username) {
    return `jcad-progress:${localAccountKey(username)}`;
}

function syntheticEmail(username) {
    return `${localAccountKey(username)}@jcad.local`;
}

function mapSupabaseUser(user) {
    const username = user.user_metadata?.username || user.email?.split('@')[0] || 'Learner';
    return {
        id: user.id,
        username,
        displayName: user.user_metadata?.display_name || username,
        role: 'learner'
    };
}

function applyAccountProgress(progress) {
    const saved = progress && typeof progress === 'object' ? progress : {};
    state.read = saved.read && typeof saved.read === 'object' ? saved.read : {};
    state.scores = saved.scores && typeof saved.scores === 'object' ? saved.scores : {};
    state.tasks = saved.tasks && typeof saved.tasks === 'object' ? saved.tasks : {};
    state.drafts = saved.drafts && typeof saved.drafts === 'object' ? saved.drafts : {};
    refreshUserProgress();
}

function refreshUserProgress() {
    state.userProgress = Object.fromEntries(['Beginner', 'Intermediate', 'Expert'].map(courseName => {
        const tasks = Array.isArray(state.tasks[courseName]) ? state.tasks[courseName] : [];
        return [courseName, {
            lessonsRead: Number(state.read[courseName] || 0),
            quizScore: Number(state.scores[courseName] || 0),
            practicePercent: Math.round(tasks.filter(Boolean).length * 20),
            improvementPercent: 0
        }];
    }));
}

function loadAccountProgress(username) {
    applyAccountProgress(readStoredObject(progressKey(username)));
}

function guestProgress() {
    return {
        read: readStoredObject('jcad-read'),
        scores: readStoredObject('jcad-scores'),
        tasks: readStoredObject('jcad-verified-tasks'),
        drafts: readStoredObject('jcad-drafts')
    };
}

function mergeProgressData(...sources) {
    const merged = { read: {}, scores: {}, tasks: {}, drafts: {} };
    sources.forEach(source => {
        if (!source || typeof source !== 'object') return;
        Object.entries(source.read || {}).forEach(([course, value]) => {
            merged.read[course] = Math.max(Number(merged.read[course] || 0), Number(value || 0));
        });
        Object.entries(source.scores || {}).forEach(([course, value]) => {
            merged.scores[course] = Math.max(Number(merged.scores[course] || 0), Number(value || 0));
        });
        Object.entries(source.tasks || {}).forEach(([course, values]) => {
            const current = Array.isArray(merged.tasks[course]) ? merged.tasks[course] : [];
            const incoming = Array.isArray(values) ? values : [];
            merged.tasks[course] = Array.from({ length: 5 }, (_, index) => Boolean(current[index] || incoming[index]));
        });
        Object.entries(source.drafts || {}).forEach(([course, values]) => {
            const current = Array.isArray(merged.drafts[course]) ? merged.drafts[course] : [];
            const incoming = Array.isArray(values) ? values : [];
            merged.drafts[course] = Array.from({ length: 5 }, (_, index) => {
                if (typeof incoming[index] === 'string') return incoming[index];
                return current[index];
            });
        });
    });
    return merged;
}

function cloudProgressToData(rows) {
    const progress = { read: {}, scores: {}, tasks: {} };
    (rows || []).forEach(row => {
        progress.read[row.course_name] = Number(row.lessons_read || 0);
        progress.scores[row.course_name] = Number(row.quiz_score || 0);
        progress.tasks[row.course_name] = Array.from({ length: 5 }, (_, index) => Boolean(row.task_completion?.[index]));
    });
    return progress;
}

async function loadCloudProgress() {
    if (!supabaseClient || !state.currentUser) throw new Error('Sign in before syncing progress.');
    const { data, error } = await supabaseClient
        .from('jcad_course_progress')
        .select('course_name, lessons_read, quiz_score, task_completion')
        .eq('user_id', state.currentUser.id);
    if (error) throw error;
    return cloudProgressToData(data);
}

async function syncEntireProgress() {
    if (!supabaseClient || !state.currentUser) return;
    for (const courseName of ['Beginner', 'Intermediate', 'Expert']) {
        const lessonsRead = Number(state.read[courseName] || 0);
        const quizScore = Number(state.scores[courseName] || 0);
        if (lessonsRead > 0 || quizScore > 0) {
            const { error } = await supabaseClient.rpc('save_jcad_progress', {
                p_course_name: courseName,
                p_lesson_index: lessonsRead > 0 ? lessonsRead - 1 : null,
                p_quiz_score: quizScore > 0 ? quizScore : null,
                p_task_index: null
            });
            if (error) throw error;
        }
        const tasks = Array.isArray(state.tasks[courseName]) ? state.tasks[courseName] : [];
        for (let index = 0; index < tasks.length; index++) {
            if (!tasks[index]) continue;
            const { error } = await supabaseClient.rpc('save_jcad_progress', {
                p_course_name: courseName,
                p_lesson_index: null,
                p_quiz_score: null,
                p_task_index: index
            });
            if (error) throw error;
        }
    }
}

async function syncProgress(payload) {
    if (navigator.onLine === false) return;
    if (!supabaseClient || !state.currentUser) throw new Error('Sign in before syncing progress.');
    const { error } = await supabaseClient.rpc('save_jcad_progress', {
        p_course_name: payload.courseName,
        p_lesson_index: payload.lessonIndex ?? null,
        p_quiz_score: payload.quizScore ?? null,
        p_task_index: payload.taskCompleted ? payload.taskIndex : null
    });
    if (error) throw error;
    const cloudProgress = await loadCloudProgress();
    applyAccountProgress(mergeProgressData(readStoredObject(progressKey(state.currentUser.username)), cloudProgress));
    saveProgress();
}

async function clearSignedInState() {
    if (navigator.onLine !== false && supabaseClient) {
        try {
            await supabaseClient.auth.signOut();
        } catch (error) {
            showToast('Logged out locally, but cloud sign-out failed.');
        }
    }
    state.currentUser = null;
    localStorage.removeItem('jcad-local-session');
    localStorage.removeItem('jcad-cloud-session');
    applyAccountProgress({
        read: readStoredObject('jcad-read'),
        scores: readStoredObject('jcad-scores'),
        tasks: readStoredObject('jcad-verified-tasks'),
        drafts: readStoredObject('jcad-drafts')
    });
}

function setCloudSession(user) {
    const mappedUser = mapSupabaseUser(user);
    state.currentUser = {
        ...mappedUser,
        id: user.id
    };
    localStorage.setItem('jcad-local-session', mappedUser.username);
    writeStoredObject('jcad-cloud-session', {
        id: user.id,
        username: mappedUser.username,
        displayName: mappedUser.displayName
    });
}

function restoreOfflineSession() {
    const savedSession = readStoredObject('jcad-cloud-session');
    if (!savedSession.id || !savedSession.username) return false;

    state.currentUser = {
        id: savedSession.id,
        username: savedSession.username,
        displayName: savedSession.displayName || savedSession.username,
        role: 'learner'
    };
    localStorage.setItem('jcad-local-session', savedSession.username);
    loadAccountProgress(savedSession.username);
    render();
    showWelcomePopup(savedSession.username);
    return true;
}

async function activateCloudSession(session, mode) {
    if (!session?.user) return;
    setCloudSession(session.user);
    const username = state.currentUser.username;
    const accountLocal = readStoredObject(progressKey(username));
    let combined = accountLocal;

    if (mode === 'create' || mode === 'login') {
        combined = mergeProgressData(accountLocal, guestProgress());
    }

    let cloudProgress = {};
    try {
        cloudProgress = await loadCloudProgress();
    } catch (error) {
        if (navigator.onLine) showToast('Cloud progress could not load. Local progress is still available.');
    }

    combined = mergeProgressData(combined, cloudProgress);
    applyAccountProgress(combined);
    saveProgress();

    if (navigator.onLine) {
        try {
            await syncEntireProgress();
        } catch (error) {
            showToast('Progress is saved on this device, but cloud sync failed.');
        }
    }

    closeModal();
    render();
    showWelcomePopup(username, mode === 'login');
}

async function loadSession() {
    render();
    if (navigator.onLine === false) {
        restoreOfflineSession();
        return;
    }
    if (!supabaseClient) {
        restoreOfflineSession();
        return;
    }
    try {
        const { data, error } = await supabaseClient.auth.getSession();
        if (error) throw error;
        if (data.session) {
            await activateCloudSession(data.session, 'restore');
        }
    } catch (error) {
        showToast('Your saved account could not be restored. You can still use guest mode.');
    }
}

async function handleAuthSubmit(mode) {
    const username = document.getElementById('authUsername').value.trim();
    const password = document.getElementById('authPassword').value;
    const message = document.getElementById('authMessage');
    const key = localAccountKey(username);

    if (!validUsername(username)) {
        message.textContent = 'Use 3–20 letters, numbers, or underscores for your username.';
        return;
    }
    if (password.length < 6) {
        message.textContent = 'Password must be at least 6 characters.';
        return;
    }

    try {
        if (navigator.onLine === false) {
            message.textContent = 'Cloud login is unavailable while offline. You can continue using guest mode.';
            return;
        }
        if (!supabaseClient) {
            message.textContent = 'Cloud account access is unavailable. Check your internet connection and try again.';
            return;
        }
        if (mode === 'register') {
            const { data, error } = await supabaseClient.auth.signUp({
                email: syntheticEmail(username),
                password,
                options: {
                    data: { username: key, display_name: username }
                }
            });
            if (error) throw error;
            if (!data.session) {
                message.textContent = 'Account created, but email confirmation is enabled. Disable email confirmation in Supabase Auth settings to use username/password accounts without email.';
                return;
            }
            await activateCloudSession(data.session, 'create');
            return;
        }

        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email: syntheticEmail(username),
            password
        });
        if (error) {
            message.textContent = 'Username or password is incorrect.';
            return;
        }
        await activateCloudSession(data.session, 'login');
    } catch (error) {
        message.textContent = error.message || 'Unable to access your cloud account.';
    }
}

function openLoginModal(initialMessage = '') {
    modalContent.innerHTML = `
        <div class="eyebrow">Learner access</div>
        <h2>Welcome to JCad Academy</h2>
        <p class="muted">Create a username and password to keep your learning progress across devices.</p>
        <div class="auth-form" style="display:grid; gap:12px; margin-top:18px;">
            <label style="display:grid; gap:6px; color:var(--white); font-weight:700;">
                Username
                <input id="authUsername" type="text" autocomplete="username" maxlength="20" required placeholder="Choose a username" style="padding:10px 12px; border-radius:8px; border:1px solid var(--border); background:#0a2332; color:var(--text);" />
            </label>
            <label style="display:grid; gap:6px; color:var(--white); font-weight:700;">
                Password
                <input id="authPassword" type="password" autocomplete="current-password" minlength="6" required placeholder="Enter password" style="padding:10px 12px; border-radius:8px; border:1px solid var(--border); background:#0a2332; color:var(--text);" />
            </label>
            <label class="toggle-row"><input id="showPasswordToggle" type="checkbox" /> Show password</label>
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:8px;">
                <button class="primary-button" id="loginSubmit" type="button">Login</button>
                <button class="secondary-button" id="registerSubmit" type="button">Create account</button>
            </div>
            <p id="authMessage" class="muted" role="status" style="min-height:1.3em; margin:0; color:var(--muted);"></p>
        </div>
    `;
    showModal();
    const usernameInput = document.getElementById('authUsername');
    const passwordInput = document.getElementById('authPassword');
    const loginSubmitButton = document.getElementById('loginSubmit');
    const message = document.getElementById('authMessage');
    let currentAuthMode = 'login';
    const setAuthMode = mode => {
        currentAuthMode = mode;
        loginSubmitButton.textContent = mode === 'register' ? 'Create account' : 'Login';
        passwordInput.autocomplete = mode === 'register' ? 'new-password' : 'current-password';
        if (mode === 'register') message.textContent = 'Choose a unique username and a password you can remember.';
    };

    if (initialMessage) {
        message.textContent = initialMessage;
    }
    loginSubmitButton.onclick = () => handleAuthSubmit(currentAuthMode);
    document.getElementById('registerSubmit').onclick = () => setAuthMode('register');
    document.getElementById('showPasswordToggle').addEventListener('change', event => {
        passwordInput.type = event.target.checked ? 'text' : 'password';
    });
    [usernameInput, passwordInput].forEach(input => input.addEventListener('keydown', event => {
        if (event.key === 'Enter') handleAuthSubmit(currentAuthMode);
    }));
}



function renderUserSummary() {

    if (!state.currentUser) return '';

    const progress = state.userProgress || {};

    const courseEntries = Object.values(progress);

    const totalPractice = courseEntries.length ? Math.round(courseEntries.reduce((sum, entry) => sum + (entry.practicePercent || 0), 0) / courseEntries.length) : 0;

    const bestQuiz = courseEntries.length ? Math.max(...courseEntries.map(entry => entry.quizScore || 0)) : 0;

    const improvement = courseEntries.length ? Math.round(courseEntries.reduce((sum, entry) => sum + (entry.improvementPercent || 0), 0) / courseEntries.length) : 0;

    const courseRows = ['Beginner', 'Intermediate', 'Expert'].map(courseName => {

        const entry = progress[courseName] || {};

        const quizScore = Number(entry.quizScore || 0);

        const practicePercent = Number(entry.practicePercent || 0);

        const lessonsRead = Number(entry.lessonsRead || 0);

        const improvementPercent = Number(entry.improvementPercent || 0);

        return `

            <div class="profile-course">

                <div>

                    <strong>${courseName}</strong>

                    <span>${quizScore}/10 quiz &bull; ${practicePercent}% practice</span>

                </div>

                <div class="profile-score">

                    <span>${lessonsRead} lessons</span>

                    <strong>${improvementPercent}%</strong>

                </div>

            </div>

        `;

    }).join('');



    return `

        <section class="feature-card profile-card" style="margin-top:22px;">

            <div class="profile-header">

                <div class="feature-icon">&#128100;</div>

                <div>

                    <h3>Welcome, ${escapeHtml(state.currentUser.displayName || state.currentUser.username)}</h3>

                    <p>Role: ${state.currentUser.role}</p>

                </div>

            </div>

            <div class="profile-overview">

                <div class="profile-stat">

                    <span>Average practice</span>

                    <strong>${totalPractice}%</strong>

                </div>

                <div class="profile-stat">

                    <span>Best quiz</span>

                    <strong>${bestQuiz}/10</strong>

                </div>

                <div class="profile-stat">

                    <span>Improvement</span>

                    <strong>${improvement}%</strong>

                </div>

            </div>

            <div class="profile-breakdown">

                <div class="profile-breakdown-head">

                    <strong>Previous scores</strong>

                    <span>${courseEntries.length ? `${courseEntries.length} courses tracked` : 'No scores yet'}</span>

                </div>

                ${courseRows}

            </div>

        </section>

    `;

}



function applyTheme(themeName) {

    const storedTheme = themeName || localStorage.getItem('jcad-theme');

    const preferredTheme = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

    const nextTheme = storedTheme || preferredTheme;

    document.body.dataset.theme = nextTheme;

    if (themeIcon) {

        themeIcon.textContent = nextTheme === 'light' ? '🌙' : '☀️';

    }

    localStorage.setItem('jcad-theme', nextTheme);

}



if (themeToggle) {

    themeToggle.addEventListener('click', () => {

        const nextTheme = document.body.dataset.theme === 'light' ? 'dark' : 'light';

        applyTheme(nextTheme);

        showToast(nextTheme === 'light' ? 'Light mode enabled.' : 'Dark mode enabled.');

    });

}



function xpTotal() {

    const lessonXp = Object.values(state.read).reduce((sum, value) => sum + value * 20, 0);

    const quizXp = Object.values(state.scores).reduce((sum, value) => sum + value * 5, 0);

    const taskXp = Object.values(state.tasks).reduce((sum, tasks) => sum + (Array.isArray(tasks) ? tasks.filter(Boolean).length * 10 : 0), 0);

    return lessonXp + quizXp + taskXp;

}

function saveProgress() {
    if (state.currentUser) {
        writeStoredObject(progressKey(state.currentUser.username), {
            read: state.read,
            scores: state.scores,
            tasks: state.tasks,
            drafts: state.drafts,
            userProgress: state.userProgress
        });
    } else {
        writeStoredObject('jcad-read', state.read);
        writeStoredObject('jcad-scores', state.scores);
        writeStoredObject('jcad-verified-tasks', state.tasks);
        writeStoredObject('jcad-drafts', state.drafts);
    }

    refreshUserProgress();

    document.getElementById('xpValue').textContent = xpTotal();

}

function courseUnlocked(name) { return name === 'Beginner' || (state.read.Beginner || 0) >= 5 && (state.scores.Beginner || 0) >= 7 && (name === 'Intermediate' || (state.read.Intermediate || 0) >= 5 && (state.scores.Intermediate || 0) >= 7); }

function render() {

    document.querySelectorAll('[data-view]').forEach(button => button.classList.toggle('active', button.dataset.view === state.view && !state.course));

    document.querySelectorAll('[data-course]').forEach(button => button.classList.toggle('active', button.dataset.course === state.course));

    document.getElementById('xpValue').textContent = xpTotal();

    const loginButton = document.getElementById('loginButton');

    if (loginButton) {

        loginButton.textContent = state.currentUser ? `Logout (${state.currentUser.username})` : 'Login';

        loginButton.classList.toggle('logout-state', Boolean(state.currentUser));

        if (state.currentUser) {

            loginButton.style.background = 'linear-gradient(135deg, #d94b4b 0%, #b62e2e 100%)';

            loginButton.style.color = '#fffaf5';

            loginButton.style.borderColor = 'rgba(255, 255, 255, .3)';

            loginButton.style.boxShadow = '0 8px 18px rgba(182, 46, 46, .28)';

        } else {

            loginButton.style.background = '';

            loginButton.style.color = '';

            loginButton.style.borderColor = '';

            loginButton.style.boxShadow = '';

        }

    }

    if (state.view === 'home') renderHome();

    if (state.view === 'courses') renderCourses();

    if (state.view === 'detail') renderDetail();

}

function progressSummaryMarkup() {

    const lessons = Object.values(state.read).reduce((sum, value) => sum + Math.min(5, Number(value) || 0), 0);

    const tasks = Object.values(state.tasks).reduce((sum, completed) => sum + (Array.isArray(completed) ? completed.filter(Boolean).length : 0), 0);

    const quizPassed = Object.values(state.scores).some(score => Number(score) >= 7);

    const beginnerComplete = Number(state.read.Beginner) >= 5 && Number(state.scores.Beginner) >= 7;

    const coursesPassed = Object.entries(state.scores).filter(([name, score]) => Number(score) >= 7 && Number(state.read[name]) >= 5).length;

    const achievements = [

        ['First lesson', lessons >= 1],

        ['Practice builder', tasks >= 3],

        ['Quiz finisher', quizPassed],

        ['Java foundations', beginnerComplete]

    ];

    return `<section class="progress-dashboard" aria-labelledby="progressTitle"><div class="progress-dashboard-head"><div><div class="eyebrow">Your learning</div><h2 id="progressTitle">Progress dashboard</h2></div><strong class="dashboard-xp">${xpTotal()} XP</strong></div><div class="progress-stats"><div class="progress-metric"><strong>${lessons}/15</strong><span>Lessons read</span><progress max="15" value="${Math.min(lessons, 15)}" aria-label="Lessons read"></progress></div><div class="progress-metric"><strong>${tasks}/15</strong><span>Practice tasks checked</span><progress max="15" value="${Math.min(tasks, 15)}" aria-label="Practice tasks checked"></progress></div><div class="progress-metric"><strong>${coursesPassed}/3</strong><span>Courses passed</span></div></div><h3>Achievements</h3><ul class="achievement-list">${achievements.map(([name, earned]) => `<li class="achievement ${earned ? 'earned' : 'locked'}"><span aria-hidden="true">${earned ? '&#10003;' : '&#9675;'}</span> ${name}</li>`).join('')}</ul></section>`;

}

function renderHome() {

    const userSummary = renderUserSummary();
    const accountMessage = state.currentUser ? '' : `<aside class="account-offline-message" role="note"><span aria-hidden="true">&#128274;</span><p><strong>Want to learn anywhere?</strong> Make an account or log in to the website to access JCad Academy online and offline.</p></aside>`;

    main.innerHTML = `${accountMessage}<section class="hero"><div class="hero-content"><div class="eyebrow">Offline learning workspace</div><h1>Learn Java. Build skills. Level up.</h1><p>Master Java through books, quizzes, and hands-on coding challenges.</p><button class="primary-button" id="startLearning">Start Learning <span aria-hidden="true">&#8594;</span></button></div></section><section class="feature-grid"><article class="feature-card"><div class="feature-icon">&#9638;</div><h3>5 books per course</h3><p>Real learning steps to build knowledge.</p></article><article class="feature-card"><div class="feature-icon">?</div><h3>10 quiz questions</h3><p>Check your understanding after each lesson.</p></article><article class="feature-card"><div class="feature-icon">&lt;/&gt;</div><h3>Hands-on practice</h3><p>Solve coding tasks and earn progress.</p></article></section>${userSummary}${progressSummaryMarkup()}`;

    document.getElementById('startLearning').onclick = () => navigate('courses');

}

function courseBookListMarkup(course) {

    return course.books.map(book => `<li>${book[0]}</li>`).join('');

}

function detailBookListMarkup(course) {

    return course.books.map((item, index) => `<button class="book-item ${index === state.book ? 'selected' : ''}" data-book-index="${index}"><span class="book-number">${index + 1}</span><span>${item[0]}</span></button>`).join('');

}

function taskListMarkup(course, selectedTaskIndex) {

    const completedTasks = Array.isArray(state.tasks[state.course]) ? state.tasks[state.course] : [];

    return course.tasks.map((task, index) => {

        const isPreviousLocked = index > 0 && !completedTasks[index - 1];

        const completionMark = completedTasks[index] ? '<span class="practice-task-complete" aria-label="Verified complete">&#10003;</span>' : '';

        return `<li><div class="practice-task-row"><button type="button" class="practice-task-select ${index === selectedTaskIndex ? 'selected' : ''}" data-practice-task="${index}" ${index === selectedTaskIndex ? 'aria-current="step"' : ''} ${isPreviousLocked ? 'disabled' : ''} title="${isPreviousLocked ? 'Complete the previous task first.' : ''}">${escapeHtml(task)}</button>${completionMark}</div></li>`;

    }).join('');

}

function checkPracticeTask(courseName, taskIndex, code) {

    const source = code.replace(/\/\/.*|\/\*[\s\S]*?\*\//g, '');

    const checks = {

        Beginner: [

            /System\.out\.print(?:ln)?\s*\(/.test(source) && ((source.match(/"(?:\\.|[^"\\])*"/g) || []).length >= 2 || (source.match(/System\.out\.print(?:ln)?\s*\(/g) || []).length >= 2),

            /\bScanner\b/.test(source) && (source.match(/\.next(?:Int|Double|Line)\s*\(/g) || []).length >= 2 && /System\.out\.print(?:ln)?\s*\(/.test(source) && /\+/.test(source),

            /\b(?:for|while)\s*\(/.test(source) && /System\.out\.print(?:ln)?\s*\(/.test(source) && /\b1\b/.test(source) && /\b10\b/.test(source),

            /\b(?:static\s+)?(?:int|double|float|long)\s+\w+\s*\([^)]*\)/.test(source) && /\breturn\b/.test(source) && /\*/.test(source),

            /\bString\s*\[\s*\]/.test(source) && /\b(?:for|while)\s*\(/.test(source) && /System\.out\.print(?:ln)?\s*\(/.test(source)

        ],

        Intermediate: [

            /\bclass\s+Student\b/.test(source) && /\bString\s+name\b/.test(source) && /\bint\s+age\b/.test(source) && /\b(?:int|double|float|String)\s+grade\b/.test(source),

            /\bclass\s+Animal\b/.test(source) && /\bclass\s+Dog\s+extends\s+Animal\b/.test(source),

            /\bArrayList\s*</.test(source) && /\.add\s*\(/.test(source) && /\b(?:for|while)\s*\(/.test(source) && /System\.out\.print(?:ln)?\s*\(/.test(source),

            /\btry\s*\{/.test(source) && /\bcatch\s*\(/.test(source),

            /@Override/.test(source) && /\b(?:extends|implements)\b/.test(source) && /\bvoid\s+\w+\s*\(/.test(source)

        ],

        Expert: [

            /\b(?:Files\.write(?:String)?|FileWriter|BufferedWriter|PrintWriter)\b/.test(source) && /\bscore\w*\b/i.test(source),

            /\bThread\b/.test(source) && (source.match(/new\s+Thread\s*\(/g) || []).length >= 2 && (source.match(/\.start\s*\(/g) || []).length >= 2,

            /\bHashSet\s*</.test(source) && /\bHashMap\s*</.test(source) && /\.add\s*\(/.test(source) && /\.put\s*\(/.test(source),

            /\b(?:class|interface)\s+\w+/.test(source) && /\b(?:Files\.write(?:String)?|FileWriter|BufferedWriter|PrintWriter)\b/.test(source),

            (/\bassert\b/.test(source) || /throw\s+new\s+IllegalStateException\s*\(/.test(source)) && /System\.out\.print(?:ln)?\s*\(/.test(source)

        ]

    };

    return checks[courseName]?.[taskIndex] === true;

}

function practiceStarterCode(task) {

    const prompt = task.replace(/[\r\n]+/g, ' ');

    return `public class Main {\n    public static void main(String[] args) {\n        // ${prompt}\n        \n    }\n}`;

}

function practiceDraft(courseName, taskIndex, task) {

    const drafts = state.drafts[courseName];

    return Array.isArray(drafts) && typeof drafts[taskIndex] === 'string' ? drafts[taskIndex] : practiceStarterCode(task);

}

let javaLoaderPromise;

let javaRuntimePromise;

let compilerArchivePromise;

let javaDisplay;

async function loadJavaRuntimeScript() {

    if (typeof window.cheerpjInit === 'function') return;

    if (!javaLoaderPromise) {

        javaLoaderPromise = new Promise((resolve, reject) => {

            const script = document.createElement('script');

            script.src = 'https://cjrtnc.leaningtech.com/4.3/loader.js';

            script.onload = () => typeof window.cheerpjInit === 'function' ? resolve() : reject(new Error('The Java runtime did not initialize.'));

            script.onerror = () => reject(new Error('The Java runtime could not be loaded. Check your connection and try again.'));

            document.head.append(script);

        }).catch(error => {

            javaLoaderPromise = null;

            throw error;

        });

    }

    await javaLoaderPromise;

}

async function initializeJavaRuntime() {

    if (!javaRuntimePromise) {

        javaRuntimePromise = (async () => {

            await loadJavaRuntimeScript();

            await window.cheerpjInit({ version: 8, status: 'none' });

            javaDisplay = window.cheerpjCreateDisplay(-1, -1, document.getElementById('javaDisplayMount'));

        })().catch(error => {

            javaRuntimePromise = null;

            throw error;

        });

    }

    await javaRuntimePromise;

}

async function loadJavaCompiler() {

    if (!compilerArchivePromise) {

        compilerArchivePromise = (async () => {

            const response = await fetch('https://browsercode.io/cheerpj/tools.jar');

            if (!response.ok) throw new Error('The Java compiler could not be downloaded. Check your connection and try again.');

            const compilerBytes = new Uint8Array(await response.arrayBuffer());

            if (compilerBytes.length < 4 ||
                compilerBytes[0] !== 0x50 ||
                compilerBytes[1] !== 0x4b ||
                compilerBytes[2] !== 0x03 ||
                compilerBytes[3] !== 0x04) {

                throw new Error('The Java compiler download was invalid. Please try again later.');

            }

            window.cheerpOSAddStringFile('/str/tools.jar', compilerBytes);

        })().catch(error => {

            compilerArchivePromise = null;

            throw error;

        });

    }

    await compilerArchivePromise;

}

async function runPracticeCode(editor, consoleOutput, status, runButton) {

    runButton.disabled = true;

    consoleOutput.textContent = 'Starting the browser Java runtime...';

    status.textContent = 'Loading Java runtime. The first run may take a little while.';

    try {

        await initializeJavaRuntime();

        status.textContent = 'Loading the Java compiler (about 18 MB; your browser may cache it)...';

        consoleOutput.textContent = 'Preparing the Java compiler...';

        await loadJavaCompiler();



        const source = editor.value;

        const classMatch = source.match(/\b(?:public\s+)?class\s+([A-Za-z_$][\w$]*)/);

        const className = classMatch ? classMatch[1] : 'Main';

        const packageMatch = source.match(/^\s*package\s+([\w.]+)\s*;/m);

        const sourcePath = `/str/${className}.java`;

        window.cheerpOSAddStringFile(sourcePath, source);

        javaDisplay.replaceChildren();

        consoleOutput.textContent = 'Compiling Java...';

        status.textContent = 'Compiling your Java program in this browser...';

        const compileExitCode = await window.cheerpjRunMain(

            'com.sun.tools.javac.Main',

            '/str/tools.jar:/files/',

            sourcePath,

            '-d',

            '/files/',

            '-source',

            '8',

            '-target',

            '8'

        );



        if (compileExitCode !== 0) {

            status.textContent = 'Compilation failed. Read the compiler message below, edit your code, and try again.';

            return false;

        }



        consoleOutput.textContent = '';

        status.textContent = 'Compilation passed. Running your Java program...';

        const mainClass = packageMatch ? `${packageMatch[1]}.${className}` : className;

        const runExitCode = await window.cheerpjRunMain(mainClass, '/files/');

        status.textContent = runExitCode === 0 ? 'Program finished.' : `Program exited with code ${runExitCode}. Check the output for details.`;

        if (!consoleOutput.textContent.trim()) consoleOutput.textContent = runExitCode === 0 ? '(Program finished with no console output.)' : 'The program did not write console output.';

        return runExitCode === 0;

    } catch (error) {

        consoleOutput.textContent = error instanceof Error ? error.message : 'The Java runtime could not run this program.';

        status.textContent = 'Java could not run. Check your connection and try again.';

        return false;

    } finally {

        runButton.disabled = false;

    }

}

function quizOptionsMarkup(question) {

    return question[1].map((option, optionIndex) => `<button class="quiz-option" data-answer="${optionIndex}">${option}</button>`).join('');

}

function courseCardMarkup(name, course) {

    const unlocked = courseUnlocked(name);

    return `<article class="course-card ${course.accent} ${unlocked ? '' : 'locked'}"><div class="course-icon">${course.icon}</div><h2>${name}</h2><p>${course.description}</p><p class="course-meta">5 books &bull; 10 quiz questions &bull; 5 tasks</p><div class="course-books"><span>Lessons inside</span><ul>${courseBookListMarkup(course)}</ul></div><button class="course-action" data-open-course="${name}" ${unlocked ? '' : 'disabled'}>${unlocked ? 'Open course' : 'Locked'}</button></article>`;

}

function renderCourses() {

    main.innerHTML = `<div class="page-heading"><div><div class="eyebrow">Learning paths</div><h1>Choose your Java path</h1><p class="muted">Start with the foundations, then unlock deeper ideas as your skills grow.</p></div></div><div class="course-search"><label for="courseSearch">Search lessons and concepts</label><input id="courseSearch" type="search" placeholder="Try inheritance or arrays"><p id="courseSearchStatus" role="status">3 learning paths</p></div><section class="course-grid">${Object.entries(courses).map(([name, course]) => courseCardMarkup(name, course)).join('')}</section><p class="empty-state" id="courseSearchEmpty" hidden>No lessons or concepts match that search.</p>`;

    main.querySelectorAll('[data-open-course]').forEach(button => button.onclick = () => openCourse(button.dataset.openCourse));

    document.getElementById('courseSearch').addEventListener('input', event => {

        const query = event.target.value.trim().toLowerCase();

        let visibleCourses = 0;

        main.querySelectorAll('.course-card').forEach(card => {

            const name = card.querySelector('h2').textContent;

            const course = courses[name];

            const searchableText = [name, course.description, ...course.goals, ...course.books.flat()].join(' ').toLowerCase();

            card.hidden = query !== '' && !searchableText.includes(query);

            if (!card.hidden) visibleCourses++;

        });

        document.getElementById('courseSearchStatus').textContent = `${visibleCourses} learning path${visibleCourses === 1 ? '' : 's'} found`;

        document.getElementById('courseSearchEmpty').hidden = visibleCourses !== 0;

    });

}

function renderDetail() {

    const course = courses[state.course];

    if (!course) return navigate('courses');

    const book = course.books[state.book];

    const readCount = state.read[state.course] || 0;

    main.innerHTML = `<div class="detail-head"><div><div class="eyebrow">${course.icon} ${state.course} path</div><h1>${state.course} Course</h1></div><button class="secondary-button" id="backCourses">&larr; Back to courses</button></div><div class="detail-grid"><section class="panel"><h2>Book list</h2><p class="muted">${readCount} of ${course.books.length} lessons marked as read.</p><div class="book-list">${detailBookListMarkup(course)}</div></section><section class="panel"><h2 class="lesson-title">${book[0]}</h2><div class="section-label">Course overview</div><div class="overview-box">${course.description}\n\nCurrent lesson: ${state.book + 1} of ${course.books.length}\n\nWhat you'll learn:\n${course.goals.map(goal => '• ' + goal).join('\n')}</div><div class="section-label">Lesson content</div><div class="lesson-box">${book[1]}\n\nQuick review:\n${book[2]}\n\nWhat you'll practice:\n- Understand the concept\n- Write clean Java code\n- Apply the idea in a small example\n- Test your understanding with the quiz</div>${javaExampleMarkup(state.course, state.book)}<div class="action-grid"><button class="lesson-button previous" id="previousBook" ${state.book === 0 ? 'disabled' : ''}>Previous</button><button class="lesson-button next" id="nextBook" ${state.book === course.books.length - 1 ? 'disabled' : ''}>Next</button><button class="lesson-button read" id="markRead">Mark this book as read</button><button class="lesson-button quiz" id="takeQuiz">Take quiz</button><button class="lesson-button practice" id="handsOn">Hands-on practice</button></div></section></div>`;

    document.getElementById('backCourses').onclick = () => navigate('courses');

    main.querySelectorAll('[data-book-index]').forEach(button => button.onclick = () => { state.book = Number(button.dataset.bookIndex); render(); });

    document.getElementById('previousBook').onclick = () => { state.book--; render(); };

    document.getElementById('nextBook').onclick = () => { state.book++; render(); };

    document.getElementById('markRead').onclick = markRead;

    document.getElementById('takeQuiz').onclick = () => openQuiz(course, state.course);

    document.getElementById('handsOn').onclick = () => openTasks(course);

    main.querySelector('[data-copy-example]').onclick = async () => {

        try {

            await navigator.clipboard.writeText(main.querySelector('[data-code-editor]').value);

            showToast('Java example copied.');

        } catch (error) {

            showToast('Clipboard unavailable. Select the code to copy it.');

        }

    };

    main.querySelector('[data-reset-example]').onclick = () => {

        main.querySelector('[data-code-editor]').value = codeExamples[state.course][state.book];

    };

}

function navigate(view) {

    state.view = view;

    if (view !== 'detail') state.course = null;

    closeModal();

    render();

    window.scrollTo({ top: 0, behavior: 'smooth' });

}

function openCourse(name) {

    if (!courseUnlocked(name)) { showToast('Finish the previous course to unlock this path.'); return; }

    state.course = name;

    state.book = 0;

    state.view = 'detail';

    render();

}

async function markRead() {

    const current = state.read[state.course] || 0;

    state.read[state.course] = Math.max(current, state.book + 1);

    saveProgress();

    let syncError = null;
    try {

        if (state.currentUser) {
            await syncProgress({ courseName: state.course, lessonIndex: state.book });
        }

    } catch (error) {
        syncError = error;
    }

    showToast(syncError
        ? 'Lesson marked on this device, but account sync failed: ' + (syncError.message || 'try again later.')
        : 'Lesson marked as read. Progress updated!');

    render();

}

function openTasks(course) {

    let selectedTaskIndex = 0;

    const selectedTask = course.tasks[selectedTaskIndex];

    const startingDraft = practiceDraft(state.course, selectedTaskIndex, selectedTask);

    modalBackdrop.querySelector('.modal').classList.add('practice-modal');

    modalContent.innerHTML = `<div class="eyebrow">Practice lab</div><h2>Hands-on coding practice</h2><p class="muted">${escapeHtml(state.course)} path</p><div class="practice-layout"><nav class="practice-task-nav" aria-label="Practice tasks"><ol class="task-list practice-task-list">${taskListMarkup(course, selectedTaskIndex)}</ol></nav><section class="practice-workbench" aria-labelledby="practiceTaskTitle"><h3 id="practiceTaskTitle">${escapeHtml(selectedTask)}</h3><label class="section-label" for="practiceCode">Your Java code</label><textarea id="practiceCode" class="code-editor practice-code" rows="14" spellcheck="false" aria-describedby="practiceStatus">${escapeHtml(startingDraft)}</textarea><div class="practice-editor-actions"><p id="practiceStatus" class="practice-status" role="status">Drafts save on this device.</p><div><button class="example-copy" type="button" id="copyPracticeCode">Copy code</button><button class="example-copy" type="button" id="resetPracticeCode">Reset</button><button class="practice-run" type="button" id="runPracticeCode">Run Java</button></div></div><div class="java-output-panel"><div class="java-output-heading"><h4>Output</h4><button type="button" class="example-copy" id="clearJavaOutput">Clear</button></div><pre id="console" class="java-console" aria-live="polite">Run your Java program to see its output here.</pre><div id="javaDisplayMount" class="java-display" aria-label="Java graphical output"></div><p class="runtime-credit">Powered by <a href="https://cheerpj.com/" target="_blank" rel="noreferrer">CheerpJ</a>. Java 8 source compatibility. Your code runs in this browser.</p></div></section></div><button class="primary-button" id="closeTasks">Done</button>`;

    showModal();

    const editor = modalContent.querySelector('#practiceCode');

    const status = modalContent.querySelector('#practiceStatus');

    const saveDraft = () => {

        const drafts = Array.isArray(state.drafts[state.course]) ? [...state.drafts[state.course]] : [];

        drafts[selectedTaskIndex] = editor.value;

        state.drafts[state.course] = drafts;

        saveProgress();

        status.textContent = 'Draft saved on this device. Click Run Java to compile and run.';

    };

    editor.addEventListener('input', saveDraft);

    const selectTask = button => {

        const index = Number(button.dataset.practiceTask);

        const completedTasks = Array.isArray(state.tasks[state.course]) ? state.tasks[state.course] : [];

        if (index > 0 && !completedTasks[index - 1]) {

            showToast('Complete the previous task before unlocking this one.');

            return;

        }

        selectedTaskIndex = index;

        modalContent.querySelectorAll('[data-practice-task]').forEach(taskButton => {

            const selected = taskButton === button;

            taskButton.classList.toggle('selected', selected);

            if (selected) taskButton.setAttribute('aria-current', 'step');

            else taskButton.removeAttribute('aria-current');

        });

        modalContent.querySelector('#practiceTaskTitle').textContent = course.tasks[selectedTaskIndex];

        editor.value = practiceDraft(state.course, selectedTaskIndex, course.tasks[selectedTaskIndex]);

        status.textContent = 'Drafts save on this device. Click Run Java to compile and run.';

    };

    const refreshTaskList = () => {

        const taskList = modalContent.querySelector('.practice-task-list');

        taskList.innerHTML = taskListMarkup(course, selectedTaskIndex);

        taskList.querySelectorAll('[data-practice-task]').forEach(button => button.addEventListener('click', () => selectTask(button)));

    };

    refreshTaskList();

    const completeTask = async () => {

        const completedTasks = Array.isArray(state.tasks[state.course]) ? [...state.tasks[state.course]] : [];

        const index = selectedTaskIndex;

        if (completedTasks[index]) return;

        if (index > 0 && !completedTasks[index - 1]) {

            status.textContent = 'This task is locked until the previous task is verified.';

            return;

        }

        try {

            if (state.currentUser) {
                await syncProgress({ courseName: state.course, taskIndex: index, taskCompleted: true });
            }

        } catch (error) {

            status.textContent = error.message || 'Unable to sync task progress.';

            return;

        }

        completedTasks[index] = true;

        state.tasks[state.course] = completedTasks;

        saveProgress();

        refreshTaskList();

        status.textContent = 'Solution verified. Task complete. 10 XP earned.';

        showToast('Solution verified. Task complete. 10 XP earned.');

    };

    modalContent.querySelector('#resetPracticeCode').onclick = () => {

        editor.value = practiceStarterCode(course.tasks[selectedTaskIndex]);

        saveDraft();

    };

    modalContent.querySelector('#copyPracticeCode').onclick = async () => {

        try {

            await navigator.clipboard.writeText(editor.value);

            showToast('Practice code copied.');

        } catch (error) {

            showToast('Clipboard unavailable. Select the code to copy it.');

        }

    };

    const runButton = modalContent.querySelector('#runPracticeCode');

    runButton.onclick = async () => {

        const ranSuccessfully = await runPracticeCode(editor, modalContent.querySelector('#console'), status, runButton);

        if (!ranSuccessfully) return;

        if (!checkPracticeTask(state.course, selectedTaskIndex, editor.value)) {

            status.textContent = "Your program ran, but it does not meet this task's requirements yet. Update the code and run it again.";

            return;

        }

        status.textContent = 'Requirements passed. Saving verified completion...';

        await completeTask();

    };

    modalContent.querySelector('#clearJavaOutput').onclick = () => {

        modalContent.querySelector('#console').textContent = '';

        status.textContent = 'Output cleared.';

    };

    document.getElementById('closeTasks').onclick = closeModal;

}

function openQuiz(course, courseName) {

    let index = 0;

    let score = 0;

    const nextQuestion = () => {

        const question = course.quiz[index];

        modalContent.innerHTML = `<div class="eyebrow">${courseName} quiz &middot; ${index + 1} of ${course.quiz.length}</div><h2>${question[0]}</h2><div>${quizOptionsMarkup(question)}</div><p class="quiz-feedback" id="quizFeedback" role="status"></p><button class="primary-button" id="nextQuestion" hidden>Next question</button>`;

        labelModalTitle();

        const options = [...modalContent.querySelectorAll('[data-answer]')];

        options.forEach(button => button.onclick = () => {

            const isCorrect = Number(button.dataset.answer) === question[2];

            if (isCorrect) score++;

            options.forEach(option => {

                option.disabled = true;

                if (Number(option.dataset.answer) === question[2]) option.classList.add('correct');

                else if (option === button) option.classList.add('incorrect');

            });

            const feedback = modalContent.querySelector('#quizFeedback');

            feedback.textContent = isCorrect ? `Correct. ${question[1][question[2]]} is the right answer.` : `Not quite. The correct answer is ${question[1][question[2]]}.`;

            const nextButton = modalContent.querySelector('#nextQuestion');

            nextButton.hidden = false;

            nextButton.textContent = index + 1 < course.quiz.length ? 'Next question' : 'See results';

        });

        modalContent.querySelector('#nextQuestion').onclick = () => {

            index++;

            if (index < course.quiz.length) nextQuestion();

            else finishQuiz();

        };

    };

    const finishQuiz = async () => {

        state.scores[courseName] = Math.max(state.scores[courseName] || 0, score);

        saveProgress();

        let syncError = null;
        try {

            if (state.currentUser) {
                await syncProgress({ courseName, quizScore: score });
            }

        } catch (error) {
            syncError = error;
        }

        modalContent.innerHTML = `<div class="eyebrow">Quiz complete</div><h2>${score}/${course.quiz.length}</h2><p class="muted">${score >= 7 ? 'Great work. Keep building your Java skills.' : 'Keep studying and try again when you are ready.'}</p>${syncError ? `<p class="muted" role="status">Your score is on this device, but account sync failed: ${escapeHtml(syncError.message || 'try again later.')}</p>` : ''}<button class="primary-button" id="finishQuiz">Return to lesson</button>`;

        labelModalTitle();

        document.getElementById('finishQuiz').onclick = () => { closeModal(); render(); };

    };

    showModal();

    nextQuestion();

}

function labelModalTitle() {

    const title = modalContent.querySelector('h2');

    if (title) title.id = 'modalTitle';

}

function showModal() { labelModalTitle(); modalBackdrop.classList.remove('hidden'); document.body.classList.add('modal-open'); }

function closeModal() {
    modalBackdrop.classList.add('hidden');
    modalBackdrop.querySelector('.modal').classList.remove('practice-modal', 'welcome-modal');
    document.body.classList.remove('modal-open');
}

let toastTimer;

function showToast(message) { toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2600); }

function showWelcomePopup(username, isReturning = false) {
    modalContent.innerHTML = `
        <div class="welcome-effect" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
        </div>
        <div class="welcome-content" role="status">
            <div class="welcome-badge">JCad Academy</div>
            <h2>${isReturning ? 'Welcome back' : 'Welcome'} to JCad Academy, ${escapeHtml(username)}!</h2>
            <p>You can now use the website even if you are offline.</p>
            <div class="welcome-orbit"><span>Java</span></div>
            <button class="primary-button" id="welcomeContinue" type="button">Start exploring</button>
        </div>
    `;
    modalBackdrop.querySelector('.modal').classList.add('welcome-modal');
    showModal();
    document.getElementById('welcomeContinue').onclick = closeModal;
}



document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => navigate(button.dataset.view)));

document.querySelectorAll('[data-course]').forEach(button => button.addEventListener('click', () => openCourse(button.dataset.course)));

document.getElementById('modalClose').addEventListener('click', closeModal);

document.getElementById('loginButton').addEventListener('click', async () => {

    const loginButton = document.getElementById('loginButton');

    if (state.currentUser) {
        await clearSignedInState();

        if (loginButton) {

            loginButton.classList.remove('logout-state');

        }

        showToast('Logged out. Your account progress is saved.');

        render();

        openLoginModal();

        return;

    }

    openLoginModal();

});

modalBackdrop.addEventListener('click', event => { if (event.target === modalBackdrop) closeModal(); });

document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

document.getElementById('mobileMenu').addEventListener('click', () => document.getElementById('sidebar').classList.toggle('open'));

document.querySelectorAll('.side-link').forEach(button => button.addEventListener('click', () => document.getElementById('sidebar').classList.remove('open')));



applyTheme();

saveProgress();

loadSession();

render();



if ('serviceWorker' in navigator && location.protocol !== 'file:') {

    navigator.serviceWorker.register('./sw.js?v=20261213-offline-fix2').catch(() => {});

}