// Global Variables
let currentCourse = "html"
let currentLessonIndex = 0
let quizAnswers = {} // Changed from const to let
let quizSubmitted = false // Declare quizSubmitted
const audioContext = new (window.AudioContext || window.webkitAudioContext)()

function playSound(type) {
  const oscillator = audioContext.createOscillator()
  const gainNode = audioContext.createGain()

  oscillator.connect(gainNode)
  gainNode.connect(audioContext.destination)

  // Different sounds for different actions
  switch (type) {
    case "click":
      oscillator.frequency.value = 800
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1)
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.1)
      break
    case "success":
      oscillator.frequency.value = 523.25 // C5
      gainNode.gain.setValueAtTime(0.15, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.3)
      setTimeout(() => {
        const osc2 = audioContext.createOscillator()
        const gain2 = audioContext.createGain()
        osc2.connect(gain2)
        gain2.connect(audioContext.destination)
        osc2.frequency.value = 659.25 // E5
        gain2.gain.setValueAtTime(0.15, audioContext.currentTime)
        gain2.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3)
        osc2.start(audioContext.currentTime)
        osc2.stop(audioContext.currentTime + 0.3)
      }, 100)
      break
    case "error":
      oscillator.frequency.value = 200
      gainNode.gain.setValueAtTime(0.15, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2)
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.2)
      break
    case "navigation":
      oscillator.frequency.value = 600
      gainNode.gain.setValueAtTime(0.08, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15)
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + 0.15)
      break
    case "complete":
      // Celebration sound
      ;[523.25, 587.33, 659.25, 783.99].forEach((freq, i) => {
        setTimeout(() => {
          const osc = audioContext.createOscillator()
          const gain = audioContext.createGain()
          osc.connect(gain)
          gain.connect(audioContext.destination)
          osc.frequency.value = freq
          gain.gain.setValueAtTime(0.1, audioContext.currentTime)
          gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2)
          osc.start(audioContext.currentTime)
          osc.stop(audioContext.currentTime + 0.2)
        }, i * 80)
      })
      break
  }
}

// Lessons Data
const lessonsData = {
  html: [
    {
      id: 1,
      title: "מבוא ל-HTML",
      content: `
                <h3>מה זה HTML?</h3>
                <p>HTML (HyperText Markup Language) היא שפת הסימון הבסיסית ליצירת דפי אינטרנט. HTML מגדירה את המבנה והתוכן של העמוד.</p>
                
                <h3>המבנה הבסיסי</h3>
                <p>כל עמוד HTML מתחיל במבנה בסיסי:</p>
                <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;כותרת העמוד&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    התוכן שלך כאן
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
                
                <h3>מה כל תגית עושה?</h3>
                <p><code>&lt;html&gt;</code> - תגית השורש של כל מסמך HTML</p>
                <p><code>&lt;head&gt;</code> - מכילה מידע על המסמך (מטא-דאטה)</p>
                <p><code>&lt;title&gt;</code> - כותרת שמופיעה בטאב הדפדפן</p>
                <p><code>&lt;body&gt;</code> - התוכן הגלוי של העמוד</p>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>העמוד הראשון שלי</title>
  </head>
  <body>
    <h1>!שלום עולם</h1>
    <p>זהו העמוד הראשון שלי ב-HTML!</p>
  </body>
</html>`,
      quiz: [
        {
          question: "מה משמעות הראשי תיבות HTML?",
          options: [
            "HyperText Markup Language",
            "High Technology Modern Language",
            "Hyperlink Text Management Language",
            "Home Tool Markup Language",
          ],
          correct: 0,
        },
        {
          question: "איזו תגית מכילה את התוכן הגלוי של העמוד?",
          options: ["<head>", "<title>", "<body>", "<html>"],
          correct: 2,
        },
        {
          question: "איפה מופיעה הכותרת שמוגדרת בתגית <title>?",
          options: ["בתוך העמוד", "בטאב הדפדפן", "בתחתית העמוד", "היא לא מופיעה"],
          correct: 1,
        },
      ],
    },
    {
      id: 2,
      title: "כותרות ופסקאות",
      content: `
                <h3>כותרות (Headings)</h3>
                <p>HTML מציעה 6 רמות של כותרות, מ-h1 ועד h6:</p>
                <pre><code>&lt;h1&gt;כותרת ראשית&lt;/h1&gt;
&lt;h2&gt;כותרת משנה&lt;/h2&gt;
&lt;h3&gt;כותרת קטנה יותר&lt;/h3&gt;</code></pre>
                
                <h3>פסקאות (Paragraphs)</h3>
                <p>תגית <code>&lt;p&gt;</code> משמשת ליצירת פסקאות טקסט:</p>
                <pre><code>&lt;p&gt;זו פסקה של טקסט.&lt;/p&gt;</code></pre>
                
                <h3>חשיבות הסימון הסמנטי</h3>
                <p>שימוש נכון בכותרות עוזר למנועי חיפוש ולנגישות.</p>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>כותרות ופסקאות</title>
  </head>
  <body>
    <h1>ברוכים הבאים לאתר שלי</h1>
    <h2>אודות</h2>
    <p>זו פסקה שמסבירה על מה האתר שלי.</p>
    
    <h2>יצירת קשר</h2>
    <p>ניתן ליצור איתי קשר בדואר אלקטרוני.</p>
  </body>
</html>`,
      quiz: [
        {
          question: "כמה רמות כותרות קיימות ב-HTML?",
          options: ["4", "5", "6", "7"],
          correct: 2,
        },
        {
          question: "איזו תגית משמשת ליצירת פסקה?",
          options: ["<paragraph>", "<p>", "<para>", "<text>"],
          correct: 1,
        },
        {
          question: "איזו כותרת היא הגדולה ביותר?",
          options: ["<h6>", "<h3>", "<h1>", "<h0>"],
          correct: 2,
        },
      ],
    },
    {
      id: 3,
      title: "קישורים ותמונות",
      content: `
                <h3>יצירת קישורים</h3>
                <p>תגית <code>&lt;a&gt;</code> משמשת ליצירת קישורים:</p>
                <pre><code>&lt;a href="https://example.com"&gt;לחץ כאן&lt;/a&gt;</code></pre>
                
                <h3>הוספת תמונות</h3>
                <p>תגית <code>&lt;img&gt;</code> משמשת להצגת תמונות:</p>
                <pre><code>&lt;img src="image.jpg" alt="תיאור התמונה"&gt;</code></pre>
                
                <h3>מה זה alt?</h3>
                <p>מאפיין alt מספק תיאור טקסט לתמונה, חשוב לנגישות.</p>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>קישורים ותמונות</title>
  </head>
  <body>
    <h1>הקישורים והתמונות שלי</h1>
    
    <p>בקר ב<a href="https://google.com">גוגל</a> לחיפוש.</p>
    
    <img src="/lush-forest-stream.png" alt="נוף טבעי יפה" width="400">
  </body>
</html>`,
      quiz: [
        {
          question: "איזו תגית משמשת ליצירת קישור?",
          options: ["<link>", "<a>", "<href>", "<url>"],
          correct: 1,
        },
        {
          question: "מה תפקיד המאפיין 'href' בתגית <a>?",
          options: ["קובע את הצבע", "מגדיר את הגודל", "מציין את כתובת היעד", "שולט בגופן"],
          correct: 2,
        },
        {
          question: "למה חשוב המאפיין 'alt' בתגית <img>?",
          options: ["לעיצוב התמונה", "לנגישות ותיאור התמונה", "לקביעת גודל התמונה", "להסתרת התמונה"],
          correct: 1,
        },
      ],
    },
    {
      id: 4,
      title: "רשימות",
      content: `
                <h3>רשימה לא ממוספרת (ul)</h3>
                <p>רשימה עם תבליטים:</p>
                <pre><code>&lt;ul&gt;
  &lt;li&gt;פריט ראשון&lt;/li&gt;
  &lt;li&gt;פריט שני&lt;/li&gt;
&lt;/ul&gt;</code></pre>
                
                <h3>רשימה ממוספרת (ol)</h3>
                <p>רשימה עם מספרים:</p>
                <pre><code>&lt;ol&gt;
  &lt;li&gt;שלב ראשון&lt;/li&gt;
  &lt;li&gt;שלב שני&lt;/li&gt;
&lt;/ol&gt;</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>רשימות</title>
  </head>
  <body>
    <h2>רשימת קניות</h2>
    <ul>
      <li>חלב</li>
      <li>לחם</li>
      <li>ביצים</li>
    </ul>
    
    <h2>מתכון לעוגה</h2>
    <ol>
      <li>מחממים תנור</li>
      <li>מערבבים מרכיבים</li>
      <li>אופים 30 דקות</li>
    </ol>
  </body>
</html>`,
      quiz: [
        {
          question: "מה ההבדל בין <ul> ל-<ol>?",
          options: [
            "<ul> לרשימות ממוספרות, <ol> לתבליטים",
            "<ul> לתבליטים, <ol> לרשימות ממוספרות",
            "אין הבדל",
            "<ul> לקישורים, <ol> לתמונות",
          ],
          correct: 1,
        },
        {
          question: "איזו תגית משמשת לכל פריט ברשימה?",
          options: ["<item>", "<list>", "<li>", "<element>"],
          correct: 2,
        },
      ],
    },
    {
      id: 5,
      title: "טפסים - חלק 1",
      content: `
                <h3>מבוא לטפסים</h3>
                <p>טפסים מאפשרים למשתמשים להזין ולשלוח מידע:</p>
                <pre><code>&lt;form&gt;
  &lt;input type="text" placeholder="שם"&gt;
  &lt;button&gt;שלח&lt;/button&gt;
&lt;/form&gt;</code></pre>
                
                <h3>סוגי שדות קלט</h3>
                <p><code>type="text"</code> - שדה טקסט רגיל</p>
                <p><code>type="email"</code> - שדה לכתובת אימייל</p>
                <p><code>type="password"</code> - שדה לסיסמה</p>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>טופס יצירת קשר</title>
  </head>
  <body>
    <h1>צור קשר</h1>
    <form>
      <input type="text" placeholder="שם מלא"><br><br>
      <input type="email" placeholder="אימייל"><br><br>
      <input type="password" placeholder="סיסמה"><br><br>
      <button>שלח</button>
    </form>
  </body>
</html>`,
      quiz: [
        {
          question: "איזו תגית משמשת ליצירת טופס?",
          options: ["<input>", "<form>", "<field>", "<submit>"],
          correct: 1,
        },
        {
          question: "מה עושה המאפיין 'placeholder'?",
          options: ["קובע את הערך", "מציג טקסט הסבר זמני", "משנה את הצבע", "מסתיר את השדה"],
          correct: 1,
        },
      ],
    },
    {
      id: 6,
      title: "טפסים - חלק 2",
      content: `
                <h3>כפתורי בחירה ותיבות סימון</h3>
                <p>כפתורי רדיו (בחירה אחת):</p>
                <pre><code>&lt;input type="radio" name="gender" value="male"&gt; זכר
&lt;input type="radio" name="gender" value="female"&gt; נקבה</code></pre>
                
                <p>תיבות סימון (בחירה מרובה):</p>
                <pre><code>&lt;input type="checkbox" value="html"&gt; HTML
&lt;input type="checkbox" value="css"&gt; CSS</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>טופס הרשמה</title>
  </head>
  <body>
    <h1>הרשמה לקורס</h1>
    <form>
      <p>מין:</p>
      <input type="radio" name="gender" value="male"> זכר
      <input type="radio" name="gender" value="female"> נקבה<br><br>
      
      <p>קורסים מעניינים:</p>
      <input type="checkbox" value="html"> HTML<br>
      <input type="checkbox" value="css"> CSS<br>
      <input type="checkbox" value="js"> JavaScript<br><br>
      
      <button>הירשם</button>
    </form>
  </body>
</html>`,
      quiz: [
        {
          question: "מה ההבדל בין radio לבין checkbox?",
          options: [
            "radio לבחירה מרובה, checkbox לבחירה אחת",
            "radio לבחירה אחת, checkbox לבחירה מרובה",
            "אין הבדל",
            "radio לטקסט, checkbox למספרים",
          ],
          correct: 1,
        },
        {
          question: "למה חשוב המאפיין 'name' בכפתורי radio?",
          options: ["לעיצוב", "כדי לקשר כפתורים לאותה קבוצה", "להסתרה", "לצבע"],
          correct: 1,
        },
      ],
    },
    {
      id: 7,
      title: "טבלאות",
      content: `
                <h3>יצירת טבלאות</h3>
                <p>טבלאות ב-HTML נוצרות עם התגיות הבאות:</p>
                <p><code>&lt;table&gt;</code> - מגדירה טבלה</p>
                <p><code>&lt;tr&gt;</code> - שורה בטבלה</p>
                <p><code>&lt;td&gt;</code> - תא בטבלה</p>
                <p><code>&lt;th&gt;</code> - תא כותרת</p>
                
                <pre><code>&lt;table&gt;
  &lt;tr&gt;
    &lt;th&gt;שם&lt;/th&gt;
    &lt;th&gt;גיל&lt;/th&gt;
  &lt;/tr&gt;
  &lt;tr&gt;
    &lt;td&gt;דני&lt;/td&gt;
    &lt;td&gt;25&lt;/td&gt;
  &lt;/tr&gt;
&lt;/table&gt;</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>טבלת תלמידים</title>
    <style>
      table { border-collapse: collapse; width: 100%; }
      th, td { border: 1px solid black; padding: 10px; text-align: right; }
      th { background-color: #4f86f7; color: white; }
    </style>
  </head>
  <body>
    <h1>רשימת תלמידים</h1>
    <table>
      <tr>
        <th>שם</th>
        <th>גיל</th>
        <th>עיר</th>
      </tr>
      <tr>
        <td>דני כהן</td>
        <td>25</td>
        <td>תל אביב</td>
      </tr>
      <tr>
        <td>שרה לוי</td>
        <td>22</td>
        <td>ירושלים</td>
      </tr>
    </table>
  </body>
</html>`,
      quiz: [
        {
          question: "איזו תגית מייצגת שורה בטבלה?",
          options: ["<td>", "<tr>", "<th>", "<table>"],
          correct: 1,
        },
        {
          question: "מה ההבדל בין <td> ל-<th>?",
          options: [
            "<th> לכותרות, <td> לתאים רגילים",
            "<td> לכותרות, <th> לתאים רגילים",
            "אין הבדל",
            "<th> לשורות, <td> לעמודות",
          ],
          correct: 0,
        },
      ],
    },
    {
      id: 8,
      title: "אלמנטים סמנטיים",
      content: `
                <h3>HTML5 סמנטי</h3>
                <p>תגיות סמנטיות נותנות משמעות לתוכן:</p>
                <p><code>&lt;header&gt;</code> - כותרת עליונה</p>
                <p><code>&lt;nav&gt;</code> - תפריט ניווט</p>
                <p><code>&lt;main&gt;</code> - תוכן ראשי</p>
                <p><code>&lt;article&gt;</code> - מאמר או תוכן עצמאי</p>
                <p><code>&lt;section&gt;</code> - קטע בעמוד</p>
                <p><code>&lt;footer&gt;</code> - תחתית העמוד</p>
                
                <h3>למה זה חשוב?</h3>
                <p>תגיות סמנטיות משפרות נגישות ו-SEO</p>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>מבנה סמנטי</title>
  </head>
  <body>
    <header>
      <h1>הבלוג שלי</h1>
      <nav>
        <a href="#home">בית</a> | 
        <a href="#about">אודות</a> | 
        <a href="#contact">יצירת קשר</a>
      </nav>
    </header>
    
    <main>
      <article>
        <h2>מאמר ראשון</h2>
        <p>זה תוכן המאמר שלי...</p>
      </article>
      
      <section>
        <h3>קטע נוסף</h3>
        <p>מידע נוסף כאן...</p>
      </section>
    </main>
    
    <footer>
      <p>© 2025 כל הזכויות שמורות</p>
    </footer>
  </body>
</html>`,
      quiz: [
        {
          question: "איזו תגית מייצגת את התוכן הראשי של העמוד?",
          options: ["<header>", "<main>", "<content>", "<body>"],
          correct: 1,
        },
        {
          question: "למה חשוב להשתמש בתגיות סמנטיות?",
          options: ["רק לעיצוב", "לנגישות ו-SEO טובים יותר", "כדי להאט את האתר", "אין חשיבות"],
          correct: 1,
        },
      ],
    },
  ],
  css: [
    {
      id: 1,
      title: "מבוא ל-CSS",
      content: `
                <h3>מה זה CSS?</h3>
                <p>CSS (Cascading Style Sheets) היא שפת עיצוב המשמשת לעיצוב מראה דפי HTML.</p>
                
                <h3>איך מוסיפים CSS?</h3>
                <p>ישנן 3 דרכים להוסיף CSS:</p>
                <p>1. Inline - בתוך תגית HTML</p>
                <p>2. Internal - בתוך תגית style בראש המסמך</p>
                <p>3. External - בקובץ CSS נפרד</p>
                
                <h3>דוגמה בסיסית</h3>
                <pre><code>h1 {
  color: blue;
  font-size: 24px;
}</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>CSS בסיסי</title>
    <style>
      body {
        font-family: Segoe UI, sans-serif;
        background-color: #f0f0f0;
        padding: 20px;
      }
      
      h1 {
        color: #4f86f7;
        text-align: center;
      }
      
      p {
        color: #666;
        line-height: 1.6;
      }
    </style>
  </head>
  <body>
    <h1>!ברוכים הבאים</h1>
    <p>זהו עמוד עם עיצוב CSS בסיסי.</p>
  </body>
</html>`,
      quiz: [
        {
          question: "מה משמעות הראשי תיבות CSS?",
          options: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets",
          ],
          correct: 1,
        },
        {
          question: "איזו דרך היא המומלצת להוספת CSS?",
          options: ["Inline בתוך התגיות", "קובץ CSS חיצוני", "JavaScript", "אין הבדל"],
          correct: 1,
        },
      ],
    },
    {
      id: 2,
      title: "צבעים וטקסט",
      content: `
                <h3>צבעים ב-CSS</h3>
                <p>ניתן להגדיר צבעים במספר דרכים:</p>
                <pre><code>color: red;
color: #ff0000;
color: rgb(255, 0, 0);
color: rgba(255, 0, 0, 0.5);</code></pre>
                
                <h3>עיצוב טקסט</h3>
                <p>מאפיינים נפוצים לעיצוב טקסט:</p>
                <p><code>font-size</code> - גודל הגופן</p>
                <p><code>font-weight</code> - עובי הגופן</p>
                <p><code>text-align</code> - יישור הטקסט</p>
                <p><code>text-decoration</code> - קישוט טקסט</p>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>צבעים וטקסט</title>
    <style>
      .title {
        color: #4f86f7;
        font-size: 32px;
        font-weight: bold;
        text-align: center;
      }
      
      .subtitle {
        color: #9b72f2;
        font-size: 20px;
        text-decoration: underline;
      }
      
      .paragraph {
        color: #64748b;
        line-height: 1.8;
        text-align: justify;
      }
    </style>
  </head>
  <body>
    <h1 class="title">כותרת מעוצבת</h1>
    <h2 class="subtitle">כותרת משנה</h2>
    <p class="paragraph">זו פסקה עם עיצוב CSS מתקדם. הטקסט מיושר ומעוצב בצורה יפה.</p>
  </body>
</html>`,
      quiz: [
        {
          question: "איזה מהבאים הוא ערך תקין לצבע?",
          options: ["color: blue;", "color: #ff0000;", "color: rgb(255, 0, 0);", "כל התשובות נכונות"],
          correct: 3,
        },
        {
          question: "איזה מאפיין שולט בעובי הגופן?",
          options: ["font-size", "font-weight", "text-weight", "font-bold"],
          correct: 1,
        },
      ],
    },
    {
      id: 3,
      title: "Box Model",
      content: `
                <h3>מודל התיבה (Box Model)</h3>
                <p>כל אלמנט ב-HTML הוא תיבה עם 4 חלקים:</p>
                <p>1. <code>content</code> - התוכן</p>
                <p>2. <code>padding</code> - ריווח פנימי</p>
                <p>3. <code>border</code> - מסגרת</p>
                <p>4. <code>margin</code> - ריווח חיצוני</p>
                
                <pre><code>div {
  padding: 20px;
  border: 2px solid black;
  margin: 10px;
}</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>Box Model</title>
    <style>
      .box {
        width: 300px;
        padding: 20px;
        border: 3px solid #4f86f7;
        margin: 20px auto;
        background-color: #eff6ff;
        text-align: center;
      }
      
      .box2 {
        padding: 30px;
        border: 5px dashed #9b72f2;
        margin: 30px;
        background-color: #f5f3ff;
      }
    </style>
  </head>
  <body>
    <div class="box">
      <h3>תיבה 1</h3>
      <p>padding: 20px, margin: 20px</p>
    </div>
    
    <div class="box2">
      <h3>תיבה 2</h3>
      <p>padding: 30px, margin: 30px</p>
    </div>
  </body>
</html>`,
      quiz: [
        {
          question: "מה ההבדל בין padding ל-margin?",
          options: [
            "padding פנימי, margin חיצוני",
            "padding חיצוני, margin פנימי",
            "אין הבדל",
            "padding לצבע, margin לגובה",
          ],
          correct: 0,
        },
        {
          question: "איזה חלק מה-Box Model הוא הקרוב ביותר לתוכן?",
          options: ["margin", "border", "padding", "content"],
          correct: 2,
        },
      ],
    },
    {
      id: 4,
      title: "Flexbox - חלק 1",
      content: `
                <h3>מה זה Flexbox?</h3>
                <p>Flexbox היא שיטת פריסה שמאפשרת לארגן אלמנטים בצורה גמישה.</p>
                
                <h3>תכונות בסיסיות</h3>
                <p><code>display: flex;</code> - הופך את האלמנט למכיל flex</p>
                <p><code>justify-content</code> - יישור אופקי</p>
                <p><code>align-items</code> - יישור אנכי</p>
                
                <pre><code>.container {
  display: flex;
  justify-content: center;
  align-items: center;
}</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>Flexbox</title>
    <style>
      .container {
        display: flex;
        justify-content: space-around;
        align-items: center;
        height: 300px;
        background-color: #f0f0f0;
        border: 2px solid #4f86f7;
      }
      
      .box {
        width: 100px;
        height: 100px;
        background-color: #4f86f7;
        color: white;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 8px;
      }
    </style>
  </head>
  <body>
    <h1>דוגמה ל-Flexbox</h1>
    <div class="container">
      <div class="box">1</div>
      <div class="box">2</div>
      <div class="box">3</div>
    </div>
  </body>
</html>`,
      quiz: [
        {
          question: "איזו תכונה הופכת אלמנט למכיל Flexbox?",
          options: ["flexbox: true;", "display: flex;", "flex: container;", "layout: flex;"],
          correct: 1,
        },
        {
          question: "איזו תכונה אחראית על יישור אופקי?",
          options: ["align-items", "justify-content", "flex-align", "horizontal-align"],
          correct: 1,
        },
      ],
    },
    {
      id: 5,
      title: "Flexbox - חלק 2",
      content: `
                <h3>תכונות מתקדמות</h3>
                <p><code>flex-direction</code> - כיוון הפריסה (row, column)</p>
                <p><code>flex-wrap</code> - האם לעטוף שורות</p>
                <p><code>gap</code> - מרווח בין אלמנטים</p>
                
                <pre><code>.container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>Flexbox מתקדם</title>
    <style>
      .container {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        gap: 15px;
        padding: 20px;
        background-color: #f0f0f0;
      }
      
      .item {
        width: 150px;
        padding: 20px;
        background-color: #9b72f2;
        color: white;
        text-align: center;
        border-radius: 8px;
      }
    </style>
  </head>
  <body>
    <h1>Flexbox עם Wrap</h1>
    <div class="container">
      <div class="item">פריט 1</div>
      <div class="item">פריט 2</div>
      <div class="item">פריט 3</div>
      <div class="item">פריט 4</div>
      <div class="item">פריט 5</div>
    </div>
  </body>
</html>`,
      quiz: [
        {
          question: "מה עושה flex-direction: column?",
          options: ["מסדר אלמנטים אנכית", "מסדר אלמנטים אופקית", "מסתיר אלמנטים", "משנה צבע"],
          correct: 0,
        },
        {
          question: "איזו תכונה יוצרת מרווח בין אלמנטים?",
          options: ["space", "gap", "margin-between", "padding-gap"],
          correct: 1,
        },
      ],
    },
    {
      id: 6,
      title: "Grid Layout",
      content: `
                <h3>CSS Grid</h3>
                <p>Grid מאפשר ליצור פריסות דו-ממדיות מורכבות.</p>
                
                <h3>תכונות בסיסיות</h3>
                <p><code>display: grid;</code> - הופך אלמנט לגריד</p>
                <p><code>grid-template-columns</code> - מגדיר עמודות</p>
                <p><code>grid-template-rows</code> - מגדיר שורות</p>
                
                <pre><code>.grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
}</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>CSS Grid</title>
    <style>
      .grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 20px;
        padding: 20px;
      }
      
      .grid-item {
        background-color: #4f86f7;
        color: white;
        padding: 30px;
        text-align: center;
        border-radius: 8px;
        font-size: 20px;
      }
    </style>
  </head>
  <body>
    <h1>דוגמה ל-Grid</h1>
    <div class="grid">
      <div class="grid-item">1</div>
      <div class="grid-item">2</div>
      <div class="grid-item">3</div>
      <div class="grid-item">4</div>
      <div class="grid-item">5</div>
      <div class="grid-item">6</div>
    </div>
  </body>
</html>`,
      quiz: [
        {
          question: "איזו תכונה הופכת אלמנט ל-Grid?",
          options: ["grid: true;", "display: grid;", "layout: grid;", "flex: grid;"],
          correct: 1,
        },
        {
          question: "מה עושה repeat(3, 1fr)?",
          options: ["יוצר 3 שורות", "יוצר 3 עמודות שוות", "חוזר 3 פעמים על הקוד", "מחלק ל-3 חלקים לא שווים"],
          correct: 1,
        },
      ],
    },
    {
      id: 7,
      title: "Transitions ו-Animations",
      content: `
                <h3>מעברים (Transitions)</h3>
                <p>מעברים יוצרים אנימציות חלקות בין מצבים:</p>
                <pre><code>.button {
  transition: all 0.3s ease;
}

.button:hover {
  transform: scale(1.1);
}</code></pre>
                
                <h3>אנימציות (Animations)</h3>
                <p>אנימציות מורכבות יותר עם keyframes:</p>
                <pre><code>@keyframes slide {
  from { transform: translateX(0); }
  to { transform: translateX(100px); }
}</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>Transitions & Animations</title>
    <style>
      .box {
        width: 150px;
        height: 150px;
        background-color: #4f86f7;
        margin: 30px;
        transition: all 0.3s ease;
      }
      
      .box:hover {
        background-color: #9b72f2;
        transform: scale(1.2) rotate(10deg);
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      }
      
      .animated {
        width: 100px;
        height: 100px;
        background-color: #10b981;
        animation: bounce 2s infinite;
      }
      
      @keyframes bounce {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-50px); }
      }
    </style>
  </head>
  <body>
    <h2>העבר עכבר על התיבה</h2>
    <div class="box"></div>
    
    <h2>אנימציה אוטומטית</h2>
    <div class="animated"></div>
  </body>
</html>`,
      quiz: [
        {
          question: "מה עושה התכונה transition?",
          options: ["יוצרת אנימציה מורכבת", "יוצרת מעבר חלק בין מצבים", "משנה את הצבע", "מסתירה אלמנטים"],
          correct: 1,
        },
        {
          question: "איך מגדירים אנימציה מותאמת אישית?",
          options: ["עם transition", "עם @keyframes", "עם animation-custom", "עם transform"],
          correct: 1,
        },
      ],
    },
  ],
  js: [
    {
      id: 1,
      title: "מבוא ל-JavaScript",
      content: `
                <h3>מה זה JavaScript?</h3>
                <p>JavaScript היא שפת תכנות שמוסיפה אינטראקטיביות לאתרים.</p>
                
                <h3>איך מוסיפים JavaScript?</h3>
                <p>ניתן להוסיף JavaScript בתוך תגית <code>&lt;script&gt;</code>:</p>
                <pre><code>&lt;script&gt;
  alert("Hello!");
&lt;/script&gt;</code></pre>
                
                <h3>console.log</h3>
                <p>פקודה זו מדפיסה הודעות בקונסול הדפדפן:</p>
                <pre><code>console.log("Hello World");</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>JavaScript בסיסי</title>
  </head>
  <body>
    <h1>!JavaScript בפעולה</h1>
    <button onclick="showMessage()">לחץ עלי</button>
    
    <script>
      function showMessage() {
        alert("!שלום מ-JavaScript");
      }
      
      console.log("העמוד נטען בהצלחה!");
    </script>
  </body>
</html>`,
      quiz: [
        {
          question: "מה עושה console.log()?",
          options: ["מציג הודעה למשתמש", "מדפיס בקונסול הדפדפן", "משנה את העיצוב", "מחסום את האתר"],
          correct: 1,
        },
        {
          question: "באיזו תגית כותבים JavaScript?",
          options: ["<js>", "<code>", "<script>", "<javascript>"],
          correct: 2,
        },
      ],
    },
    {
      id: 2,
      title: "משתנים וטיפוסים",
      content: `
                <h3>הצהרה על משתנים</h3>
                <p>ב-JavaScript משתמשים ב-let, const או var:</p>
                <pre><code>let name = "דני";
const age = 25;
var city = "תל אביב";</code></pre>
                
                <h3>טיפוסי נתונים</h3>
                <p><code>String</code> - מחרוזת טקסט</p>
                <p><code>Number</code> - מספר</p>
                <p><code>Boolean</code> - אמת/שקר</p>
                <p><code>Array</code> - מערך</p>
                <p><code>Object</code> - אובייקט</p>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>משתנים</title>
  </head>
  <body>
    <h1>עבודה עם משתנים</h1>
    <p id="output"></p>
    
    <script>
      let firstName = "דני";
      let lastName = "כהן";
      const age = 25;
      let isStudent = true;
      
      let message = "שלום, שמי " + firstName + " " + lastName;
      message += " ואני בן " + age;
      message += isStudent ? " ואני סטודנט" : "";
      
      document.getElementById("output").textContent = message;
      console.log("Type of age:", typeof age);
      console.log("Type of isStudent:", typeof isStudent);
    </script>
  </body>
</html>`,
      quiz: [
        {
          question: "מה ההבדל בין let ל-const?",
          options: [
            "let לא ניתן לשינוי, const ניתן",
            "let ניתן לשינוי, const לא ניתן",
            "אין הבדל",
            "let לטקסט, const למספרים",
          ],
          correct: 1,
        },
        {
          question: "איזה טיפוס נתונים הוא true/false?",
          options: ["String", "Number", "Boolean", "Binary"],
          correct: 2,
        },
      ],
    },
    {
      id: 3,
      title: "פונקציות",
      content: `
                <h3>מה זו פונקציה?</h3>
                <p>פונקציה היא בלוק של קוד שניתן להפעיל מספר פעמים.</p>
                
                <h3>הגדרת פונקציה</h3>
                <pre><code>function greet(name) {
  return "שלום " + name;
}</code></pre>
                
                <h3>Arrow Functions</h3>
                <p>דרך מודרנית יותר לכתוב פונקציות:</p>
                <pre><code>const greet = (name) => {
  return "שלום " + name;
};</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>פונקציות</title>
  </head>
  <body>
    <h1>חישובון פשוט</h1>
    <button onclick="calculate()">חשב</button>
    <p id="result"></p>
    
    <script>
      function add(a, b) {
        return a + b;
      }
      
      const multiply = (a, b) => a * b;
      
      const divide = (a, b) => {
        if (b === 0) return "לא ניתן לחלק באפס!";
        return a / b;
      };
      
      function calculate() {
        let sum = add(5, 3);
        let product = multiply(4, 6);
        let quotient = divide(10, 2);
        
        document.getElementById("result").innerHTML = 
          \`5 + 3 = \${sum}<br>4 × 6 = \${product}<br>10 ÷ 2 = \${quotient}\`;
      }
    </script>
  </body>
</html>`,
      quiz: [
        {
          question: "איך מגדירים פונקציה רגילה?",
          options: ["func myFunc() {}", "function myFunc() {}", "def myFunc() {}", "create function myFunc() {}"],
          correct: 1,
        },
        {
          question: "מה זה Arrow Function?",
          options: ["פונקציה עם חץ בשם", "דרך מודרנית לכתוב פונקציות", "פונקציה שמחזירה חץ", "פונקציה מהירה יותר"],
          correct: 1,
        },
      ],
    },
    {
      id: 4,
      title: "תנאים ולולאות",
      content: `
                <h3>תנאים (If/Else)</h3>
                <p>תנאים מאפשרים להריץ קוד על בסיס조건:</p>
                <pre><code>if (age >= 18) {
  console.log("בגיר");
} else {
  console.log("קטין");
}</code></pre>
                
                <h3>לולאות (Loops)</h3>
                <p>לולאת for:</p>
                <pre><code>for (let i = 0; i < 5; i++) {
  console.log(i);
}</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>תנאים ולולאות</title>
  </head>
  <body>
    <h1>בדיקת גיל וספירה</h1>
    <input
type = "number"
id = "ageInput"
placeholder = "הכנס גיל" > <button onclick="checkAge()">בדוק גיל</button> < p
id="ageResult">
</p>
;(<button onclick="countNumbers()">ספור מ-1 עד 10</button>) < p
id="countResult">
</p>

<script>
function checkAge() {
  const age = document.getElementById("ageInput").value
  let result = ""

  if (age >= 18) {
    result = "אתה בגיר 👍"
  } else if (age >= 13) {
    result = "אתה נער/ה 🎓"
  } else {
    result = "אתה ילד/ה 🧒"
  }

  document.getElementById("ageResult").textContent = result
}

function countNumbers() {
  let output = ""
  for (let i = 1; i <= 10; i++) {
    output += i + " "
  }
  document.getElementById("countResult").textContent = output
}
</script>
</body>
</html>`,
      quiz: [
        {
          question: "מה התנאי שבודק אם מספר גדול מ-10?",
          options: ["if (x > 10)", "if x > 10", "if (x => 10)", "when (x > 10)"],
          correct: 0,
        },
        {
          question: "מה עושה לולאת for?",
          options: ["רצה קוד פעם אחת", "חוזרת על קוד מספר פעמים", "בודקת תנאי", "יוצרת משתנה"],
          correct: 1,
        },
      ],
    },
    {
      id: 5,
      title: "תנאים (if/else)",
      content: `
                <h3>מבנה תנאי</h3>
                <p>תנאים מאפשרים להריץ קוד רק אם תנאי מסוים מתקיים:</p>
                <pre><code>if (age >= 18) {
  console.log("אתה בגיר");
} else {
  console.log("אתה קטין");
}</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>תנאים</title>
    <style>
      body { font-family: Segoe UI, sans-serif; padding: 20px; text-align: center; }
      input { padding: 10px; font-size: 16px; margin: 10px; }
      button { padding: 10px 20px; font-size: 16px; background: #4f86f7; color: white; border: none; cursor: pointer; border-radius: 5px; }
      #ageResult { font-size: 24px; margin-top: 20px; font-weight: bold; }
    </style>
  </head>
  <body>
    <h1>בדיקת גיל</h1>
    <input type="number" id="ageInput" placeholder="הכנס גיל">
    <button onclick="checkAge()">בדוק</button>
    <div id="ageResult"></div>

    <script>
      function checkAge() {
        const age = document.getElementById("ageInput").value;
        let result = "";

        if (age >= 18) {
          result = "אתה בגיר 👍";
        } else if (age >= 13) {
          result = "אתה נער/ה 🎓";
        } else {
          result = "אתה ילד/ה 🧒";
        }

        document.getElementById("ageResult").textContent = result;
      }
    </script>
  </body>
</html>`,
      quiz: [
        {
          question: "מהו מבנה תנאי בסיסי ב-JavaScript?",
          options: ["if...else", "for...loop", "function...return", "var...let"],
          correct: 0,
        },
        {
          question: "מתי הקוד בתוך else מתבצע?",
          options: ["תמיד", "אף פעם", "כשהתנאי ב-if לא מתקיים", "כשהתנאי ב-if מתקיים"],
          correct: 2,
        },
      ],
    },
    {
      id: 6,
      title: "לולאות (Loops)",
      content: `
                <h3>לולאת for</h3>
                <p>לולאות מאפשרות לחזור על פעולה מספר פעמים:</p>
                <pre><code>for (let i = 0; i < 10; i++) {
  console.log(i);
}</code></pre>
                
                <h3>לולאת while</h3>
                <pre><code>let count = 0;
while (count < 5) {
  console.log(count);
  count++;
}</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>לולאות</title>
    <style>
      body { font-family: Segoe UI, sans-serif; padding: 20px; text-align: center; }
      button { padding: 10px 20px; font-size: 16px; background: #4f86f7; color: white; border: none; cursor: pointer; border-radius: 5px; margin: 10px; }
      #countResult { font-size: 20px; margin-top: 20px; font-weight: bold; letter-spacing: 3px; }
    </style>
  </head>
  <body>
    <h1>ספירה מ-1 עד 10</h1>
    <button onclick="countNumbers()">ספור!</button>
    <div id="countResult"></div>

    <script>
      function countNumbers() {
        let output = "";
        for (let i = 1; i <= 10; i++) {
          output += i + " ";
        }
        document.getElementById("countResult").textContent = output;
      }
    </script>
  </body>
</html>`,
      quiz: [
        {
          question: "איך מגדירים לולאת for?",
          options: [
            "for (initialization; condition; increment)",
            "while (condition)",
            "loop (times)",
            "repeat (number)",
          ],
          correct: 0,
        },
        {
          question: "מתי לולאת while מפסיקה?",
          options: ["אחרי 10 חזרות", "כשהתנאי הופך ל-false", "כשהתנאי הופך ל-true", "אף פעם"],
          correct: 1,
        },
      ],
    },
    {
      id: 7,
      title: "מערכים (Arrays)",
      content: `
                <h3>מה זה מערך?</h3>
                <p>מערך הוא אוסף של ערכים:</p>
                <pre><code>let fruits = ["תפוח", "בננה", "תפוז"];
console.log(fruits[0]); // "תפוח"</code></pre>
                
                <h3>פעולות על מערכים</h3>
                <p><code>push()</code> - הוספת פריט בסוף</p>
                <p><code>pop()</code> - הסרת פריט מהסוף</p>
                <p><code>length</code> - מספר הפריטים</p>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>מערכים</title>
    <style>
      body { font-family: Segoe UI, sans-serif; padding: 20px; text-align: center; }
      input { padding: 10px; font-size: 16px; margin: 10px; width: 200px; }
      button { padding: 10px 20px; font-size: 16px; background: #4f86f7; color: white; border: none; cursor: pointer; border-radius: 5px; margin: 5px; }
      ul { list-style: none; padding: 0; margin-top: 20px; }
      li { background: #f0f0f0; margin: 5px auto; padding: 10px; width: 300px; border-radius: 5px; }
    </style>
  </head>
  <body>
    <h1>רשימת משימות</h1>
    <input type="text" id="taskInput" placeholder="הוסף משימה">
    <button onclick="addTask()">הוסף</button>
    <button onclick="removeTask()">הסר אחרון</button>
    <ul id="taskList"></ul>

    <script>
      let tasks = ["ללמוד JavaScript", "לבנות פרויקט", "להצליח!"];
      
      function displayTasks() {
        let list = document.getElementById("taskList");
        list.innerHTML = "";
        
        tasks.forEach((task, index) => {
          list.innerHTML += "<li>" + (index + 1) + ". " + task + "</li>";
        });
      }
      
      function addTask() {
        let input = document.getElementById("taskInput");
        if (input.value) {
          tasks.push(input.value);
          input.value = "";
          displayTasks();
        }
      }
      
      function removeTask() {
        tasks.pop();
        displayTasks();
      }
      
      displayTasks();
    </script>
  </body>
</html>`,
      quiz: [
        {
          question: "איך ניגשים לפריט הראשון במערך?",
          options: ["array[1]", "array[0]", "array.first", "array.get(0)"],
          correct: 1,
        },
        {
          question: "מה עושה המתודה push()?",
          options: ["מוחקת פריט ראשון", "מוחקת פריט אחרון", "מוסיפה פריט לסוף המערך", "מוסיפה פריט להתחלת המערך"],
          correct: 2,
        },
      ],
    },
    {
      id: 8,
      title: "מניפולציה של DOM",
      content: `
                <h3>מה זה DOM?</h3>
                <p>DOM (Document Object Model) מייצג את מבנה העמוד. JavaScript יכול לשנות אותו.</p>
                
                <h3>שיטות נפוצות</h3>
                <p><code>getElementById()</code> - מציאת אלמנט לפי ID</p>
                <p><code>textContent</code> - שינוי טקסט</p>
                <p><code>style</code> - שינוי עיצוב</p>
                <p><code>createElement()</code> - יצירת אלמנט חדש</p>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>מניפולציה של DOM</title>
    <style>
      body { font-family: Segoe UI, sans-serif; padding: 20px; text-align: center; }
      button { padding: 10px 20px; font-size: 16px; background: #4f86f7; color: white; border: none; cursor: pointer; border-radius: 5px; margin: 5px; }
      .box { background: #f0f0f0; padding: 20px; margin: 20px auto; width: 200px; border-radius: 8px; transition: 0.3s; }
    </style>
  </head>
  <body>
    <h1 id="title">כותרת ישנה</h1>
    <button onclick="changeTitle()">שנה כותרת</button>
    
    <div class="box" id="box1">תיבה 1</div>
    <button onclick="changeColor()">שנה צבע</button>
    
    <button onclick="addBox()">הוסף תיבה</button>

    <script>
      function changeTitle() {
        document.getElementById("title").textContent = "כותרת חדשה!";
      }
      
      function changeColor() {
        let box = document.getElementById("box1");
        box.style.backgroundColor = "#4f86f7";
        box.style.color = "white";
      }
      
      function addBox() {
        let newBox = document.createElement("div");
        newBox.className = "box";
        newBox.textContent = "תיבה חדשה!";
        document.body.appendChild(newBox);
      }
    </script>
  </body>
</html>`,
      quiz: [
        {
          question: "איזו מתודה משמשת למציאת אלמנט לפי ID?",
          options: ["findElement()", "getElementById()", "querySelector()", "getElement()"],
          correct: 1,
        },
        {
          question: "איך משנים את התוכן הטקסטואלי של אלמנט?",
          options: ["element.text", "element.innerHTML", "element.textContent", "element.value"],
          correct: 2,
        },
      ],
    },
    {
      id: 9,
      title: "אירועים (Events)",
      content: `
                <h3>מה הם אירועים?</h3>
                <p>אירועים הם פעולות שקורות בדפדפן.</p>
                
                <h3>אירועים נפוצים</h3>
                <p><code>click</code> - לחיצה על אלמנט</p>
                <p><code>mouseover</code> - עכבר מעל אלמנט</p>
                <p><code>keypress</code> - לחיצה על מקש</p>
                <p><code>submit</code> - שליחת טופס</p>
                
                <h3>הוספת מאזין אירועים</h3>
                <pre><code>element.addEventListener('click', function() {
  // קוד לביצוע
});</code></pre>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>אירועים</title>
    <style>
      .interactive-box {
        width: 200px;
        height: 200px;
        background-color: #4f86f7;
        margin: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 20px;
        border-radius: 10px;
        cursor: pointer;
        transition: all 0.3s;
      }
    </style>
  </head>
  <body>
    <h1>אינטראקציה עם אירועים</h1>
    <div class="interactive-box" id="box">עבור עלי!</div>
    <p id="status">המתן לפעולה...</p>
    
    <script>
      let box = document.getElementById("box");
      let status = document.getElementById("status");
      
      box.addEventListener("click", function() {
        box.style.backgroundColor = "#9b72f2";
        status.textContent = "לחצת על התיבה!";
      });
      
      box.addEventListener("mouseover", function() {
        box.style.transform = "scale(1.1)";
        status.textContent = "העכבר מעל התיבה";
      });
      
      box.addEventListener("mouseout", function() {
        box.style.transform = "scale(1)";
        status.textContent = "העכבר יצא מהתיבה";
      });
    </script>
  </body>
</html>`,
      quiz: [
        {
          question: "איך מוסיפים מאזין אירועים?",
          options: ["addListener()", "addEventListener()", "onEvent()", "listen()"],
          correct: 1,
        },
        {
          question: "איזה אירוע מתרחש כשמעבירים עכבר מעל אלמנט?",
          options: ["click", "hover", "mouseover", "mouseenter"],
          correct: 2,
        },
      ],
    },
    {
      id: 10,
      title: "פרויקט סיכום",
      content: `
                <h3>בניית אפליקציה אינטראקטיבית</h3>
                <p>נשלב את כל מה שלמדנו:</p>
                <p>• HTML למבנה</p>
                <p>• CSS לעיצוב</p>
                <p>• JavaScript לאינטראקטיביות</p>
                
                <h3>הפרויקט: מחשבון פשוט</h3>
                <p>נבנה מחשבון עם כל 4 פעולות החשבון הבסיסיות.</p>
            `,
      code: `<!DOCTYPE html>
<html>
  <head>
    <title>מחשבון</title>
    <style>
      body {
        font-family: Segoe UI, sans-serif;
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      }
      
      .calculator {
        background: white;
        padding: 30px;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
      }
      
      input {
        width: 100%;
        padding: 15px;
        font-size: 24px;
        text-align: right;
        border: 2px solid #ddd;
        border-radius: 10px;
        margin-bottom: 20px;
      }
      
      .buttons {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
      }
      
      button {
        padding: 20px;
        font-size: 20px;
        border: none;
        border-radius: 10px;
        background: #4f86f7;
        color: white;
        cursor: pointer;
        transition: all 0.3s;
      }
      
      button:hover {
        background: #3a6fd8;
        transform: scale(1.05);
      }
      
      .operator { background: #9b72f2; }
      .operator:hover { background: #7c5cd0; }
      .equals { background: #10b981; grid-column: span 2; }
      .equals:hover { background: #059669; }
    </style>
  </head>
  <body>
    <div class="calculator">
      <input type="text" id="display" readonly value="0">
      <div class="buttons">
        <button onclick="clearDisplay()">C</button>
        <button onclick="appendNumber('/')" class="operator">÷</button>
        <button onclick="appendNumber('*')" class="operator">×</button>
        <button onclick="deleteLast()">⌫</button>
        
        <button onclick="appendNumber('7')">7</button>
        <button onclick="appendNumber('8')">8</button>
        <button onclick="appendNumber('9')">9</button>
        <button onclick="appendNumber('-')" class="operator">-</button>
        
        <button onclick="appendNumber('4')">4</button>
        <button onclick="appendNumber('5')">5</button>
        <button onclick="appendNumber('6')">6</button>
        <button onclick="appendNumber('+')" class="operator">+</button>
        
        <button onclick="appendNumber('1')">1</button>
        <button onclick="appendNumber('2')">2</button>
        <button onclick="appendNumber('3')">3</button>
        <button onclick="appendNumber('.')">.</button>
        
        <button onclick="appendNumber('0')">0</button>
        <button onclick="calculate()" class="equals">=</button>
      </div>
    </div>
    
    <script>
      let display = document.getElementById("display");
      let currentValue = "0";
      
      function appendNumber(num) {
        if (currentValue === "0") {
          currentValue = num;
        } else {
          currentValue += num;
        }
        display.value = currentValue;
      }
      
      function clearDisplay() {
        currentValue = "0";
        display.value = currentValue;
      }
      
      function deleteLast() {
        currentValue = currentValue.slice(0, -1) || "0";
        display.value = currentValue;
      }
      
      function calculate() {
        try {
          currentValue = eval(currentValue).toString();
          display.value = currentValue;
        } catch (error) {
          display.value = "שגיאה";
          currentValue = "0";
        }
      }
    </script>
  </body>
</html>`,
      quiz: [
        {
          question: "איזה אלמנט HTML משמש להצגת התוצאה במחשבון?",
          options: ["<div>", "<input>", "<span>", "<p>"],
          correct: 1,
        },
        {
          question: "איך יצרנו את פריסת הכפתורים?",
          options: ["Flexbox", "CSS Grid", "Float", "Position"],
          correct: 1,
        },
        {
          question: "מה קורה כשלוחצים על כפתור במחשבון?",
          options: ["דף נטען מחדש", "מופעלת פונקציה ב-JavaScript", "נשלח טופס", "מוצגת התראה"],
          correct: 1,
        },
      ],
    },
  ],
}

// Navigation Functions
function startLearning() {
  playSound("click")
  document.getElementById("lessons").scrollIntoView({ behavior: "smooth" })
}

function showCourse(course) {
  playSound("navigation")
  currentCourse = course
  currentLessonIndex = 0

  // Hide home sections
  document.getElementById("home").style.display = "none"
  document.getElementById("lessons").style.display = "none"

  // Show lesson viewer
  document.getElementById("lesson-viewer").style.display = "block"

  // Populate lesson list
  populateLessonList()

  // Show first lesson
  showLesson(0)

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" })
}

function backToHome() {
  playSound("navigation")
  document.getElementById("home").style.display = "grid"
  document.getElementById("lessons").style.display = "block"
  document.getElementById("lesson-viewer").style.display = "none"
  window.scrollTo({ top: 0, behavior: "smooth" })
}

function populateLessonList() {
  const lessonList = document.getElementById("lesson-list")
  lessonList.innerHTML = ""

  const lessons = lessonsData[currentCourse]

  lessons.forEach((lesson, index) => {
    const lessonItem = document.createElement("div")
    lessonItem.className = "lesson-item" + (index === currentLessonIndex ? " active" : "")
    lessonItem.innerHTML = `
            <span class="lesson-number">${lesson.id}</span>
            <span class="lesson-name">${lesson.title}</span>
        `
    lessonItem.onclick = () => showLesson(index)
    lessonList.appendChild(lessonItem)
  })
}

function showLesson(index) {
  playSound("navigation")
  const lessons = lessonsData[currentCourse]
  if (index < 0 || index >= lessons.length) return

  currentLessonIndex = index
  const lesson = lessons[index]

  // Reset quiz state
  quizAnswers = {}
  quizSubmitted = false // Reset quizSubmitted when a new lesson is shown

  // Update badge
  const badge = document.getElementById("lesson-badge")
  badge.textContent = currentCourse.toUpperCase()
  badge.style.color = currentCourse === "html" ? "#e34c26" : currentCourse === "css" ? "#264de4" : "#f0db4f"
  badge.style.borderColor =
    currentCourse === "html"
      ? "rgba(227, 76, 38, 0.3)"
      : currentCourse === "css"
        ? "rgba(38, 77, 228, 0.3)"
        : "rgba(240, 219, 79, 0.3)"
  badge.style.background =
    currentCourse === "html"
      ? "rgba(227, 76, 38, 0.1)"
      : currentCourse === "css"
        ? "rgba(38, 77, 228, 0.1)"
        : "rgba(240, 219, 79, 0.1)"

  // Update title
  document.getElementById("lesson-title").textContent = lesson.title

  // Update content
  document.getElementById("lesson-text").innerHTML = lesson.content

  // Update code editor
  document.getElementById("code-input").value = lesson.code

  // Update active state in sidebar
  const lessonItems = document.querySelectorAll(".lesson-item")
  lessonItems.forEach((item, i) => {
    if (i === index) {
      item.classList.add("active")
    } else {
      item.classList.remove("active")
    }
  })

  // Run code automatically
  runCode()

  displayQuiz(lesson.quiz)
}

function displayQuiz(quizQuestions) {
  const quizSection = document.getElementById("quiz-section")
  const quizContent = document.getElementById("quiz-content")
  const quizResult = document.getElementById("quiz-result")
  const submitButton = document.getElementById("submit-quiz")

  if (!quizQuestions || quizQuestions.length === 0) {
    quizSection.style.display = "none"
    return
  }

  quizSection.style.display = "block"
  quizResult.style.display = "none"
  submitButton.disabled = false

  quizContent.innerHTML = ""

  quizQuestions.forEach((q, qIndex) => {
    const questionDiv = document.createElement("div")
    questionDiv.className = "quiz-question"

    let optionsHtml = '<div class="quiz-options">'
    q.options.forEach((option, oIndex) => {
      optionsHtml += `
        <div class="quiz-option" id="option-${qIndex}-${oIndex}">
          <input type="radio" 
                 name="question-${qIndex}" 
                 value="${oIndex}" 
                 id="q${qIndex}o${oIndex}"
                 onchange="saveAnswer(${qIndex}, ${oIndex})">
          <label for="q${qIndex}o${oIndex}">${option}</label>
        </div>
      `
    })
    optionsHtml += "</div>"

    questionDiv.innerHTML = `
      <div class="quiz-question-text">${qIndex + 1}. ${q.question}</div>
      ${optionsHtml}
    `

    quizContent.appendChild(questionDiv)
  })
}

function saveAnswer(questionIndex, optionIndex) {
  playSound("click")
  quizAnswers[questionIndex] = optionIndex
}

function submitQuiz() {
  playSound("click")
  const lessons = lessonsData[currentCourse]
  const lesson = lessons[currentLessonIndex]

  if (!lesson.quiz) return

  quizSubmitted = true
  let correctCount = 0

  lesson.quiz.forEach((q, qIndex) => {
    const userAnswer = quizAnswers[qIndex]
    const isCorrect = userAnswer === q.correct

    if (isCorrect) correctCount++

    // Mark the options
    q.options.forEach((option, oIndex) => {
      const optionElement = document.getElementById(`option-${qIndex}-${oIndex}`)
      if (oIndex === q.correct) {
        optionElement.classList.add("correct")
      } else if (oIndex === userAnswer && !isCorrect) {
        optionElement.classList.add("incorrect")
      }
    })
  })

  // Show results
  const percentage = (correctCount / lesson.quiz.length) * 100
  const quizResult = document.getElementById("quiz-result")

  let scoreClass = "needs-improvement"
  let message = "כדאי לחזור על החומר"
  let feedback = "נסה שוב אחרי שתסקור את השיעור"

  if (percentage >= 80) {
    scoreClass = "excellent"
    message = "!מעולה"
    feedback = "הבנת את החומר בצורה מושלמת!"
    playSound("complete")
  } else if (percentage >= 60) {
    scoreClass = "good"
    message = "יפה מאוד!"
    feedback = "אתה בכיוון הנכון, המשך כך!"
    playSound("success")
  } else {
    playSound("error")
  }

  quizResult.innerHTML = `
    <div class="quiz-result-score ${scoreClass}">${correctCount}/${lesson.quiz.length}</div>
    <div class="quiz-result-message">${message}</div>
    <div class="quiz-result-feedback">${feedback}</div>
    <div style="margin-top: 1rem; color: var(--text-secondary);">
      ציון: ${Math.round(percentage)}%
    </div>
  `

  quizResult.style.display = "block"
  document.getElementById("submit-quiz").disabled = true
}

function nextLesson() {
  playSound("navigation")
  const lessons = lessonsData[currentCourse]
  if (currentLessonIndex < lessons.length - 1) {
    showLesson(currentLessonIndex + 1)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }
}

function previousLesson() {
  playSound("navigation")
  if (currentLessonIndex > 0) {
    showLesson(currentLessonIndex - 1)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }
}

function runCode() {
  playSound("click")
  const code = document.getElementById("code-input").value
  const outputFrame = document.getElementById("output-frame")

  const iframeDoc = outputFrame.contentDocument || outputFrame.contentWindow.document
  iframeDoc.open()
  iframeDoc.write(code)
  iframeDoc.close()
}

// Set active nav link on scroll
window.addEventListener("scroll", () => {
  const sections = ["home", "lessons", "practice"]
  const navLinks = document.querySelectorAll(".nav-link")

  let current = ""
  sections.forEach((section) => {
    const element = document.getElementById(section)
    if (element) {
      const rect = element.getBoundingClientRect()
      if (rect.top <= 100 && rect.bottom >= 100) {
        current = section
      }
    }
  })

  navLinks.forEach((link) => {
    link.classList.remove("active")
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active")
    }
  })
})
