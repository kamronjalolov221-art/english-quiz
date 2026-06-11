import { useState, useEffect } from "react";

const allQuestions = [
  // Bo'lim 16 - Phrasal Verbs OUT
  { uz: "Tashqariga chiqmoq / o'chmoq / urfdan qolmoq", en: "Go out", section: 16 },
  { uz: "Olovni o'chirmoq / e'lon qilmoq", en: "Put out", section: 16 },
  { uz: "Yakunda boshqacha bo'lib chiqmoq", en: "Turn out to", section: 16 },
  { uz: "Chiroqni / mashinani o'chirmoq", en: "Turn out / turn off", section: 16 },
  { uz: "Puflab o'chirmoq", en: "Blow out", section: 16 },
  { uz: "Jismoniy mashq qilmoq / yaxshilanmoq / hisoblamoq", en: "Work out", section: 16 },
  { uz: "Bajarmoq / ado etmoq", en: "Carry out", section: 16 },
  { uz: "Janjallashmoq", en: "Fall out with smb", section: 16 },
  { uz: "Tarqatmoq / bermoq", en: "Give out / Hand out", section: 16 },
  { uz: "E'tiborni qaratmoq / izoh qoldirmoq", en: "Point out", section: 16 },
  { uz: "Tugamoq / tugatmoq", en: "Run out (of)", section: 16 },
  { uz: "Yechim topmoq / hal qilmoq / tartibga solmoq", en: "Sort out", section: 16 },
  { uz: "Foydalanmoq / sinab ko'rmoq", en: "Try out", section: 16 },

  // Bo'lim 17 - Prepositions D
  { uz: "...dan o'lmoq", en: "Die from/of", section: 17 },
  { uz: "Baxtsiz hodisada o'lmoq", en: "Die in (an accident)", section: 17 },
  { uz: "...dan farq qilmoq", en: "Differ from", section: 17 },
  { uz: "Farq bo'lmoq", en: "(have) a difference between/of", section: 17 },
  { uz: "...dan farqli", en: "Different from", section: 17 },
  { uz: "...dagi qiyinchilik", en: "Difficulty in/with", section: 17 },
  { uz: "Kamchilik / noafzallik", en: "Disadvantage of", section: 17 },
  { uz: "Norozi bo'lmoq", en: "Disagree with", section: 17 },
  { uz: "Ko'ngli qolmoq", en: "Disappointed with/about", section: 17 },
  { uz: "Ma'qullamaslik", en: "Disapprove of", section: 17 },
  { uz: "...dan chiqarib yubormoq", en: "Discharge smb from", section: 17 },
  { uz: "...dan umidsizlangan", en: "Discouraged from", section: 17 },
  { uz: "Muhokama", en: "Discussion about/on", section: 17 },
  { uz: "...jirkangan / nafratlangan", en: "Disgusted by/at", section: 17 },
  { uz: "...dan voz kechmoq", en: "Dismiss from", section: 17 },

  // Bo'lim 18 - Phrasal Verbs ON/OFF (1)
  { uz: "Barqaror davom etmoq / sodir etmoq", en: "Go on / Carry on", section: 18 },
  { uz: "Bekor qilmoq", en: "Call off", section: 18 },
  { uz: "Kechiktirmoq / keyingi muddatga qoldirmoq", en: "Put off", section: 18 },
  { uz: "Kiymoq / semirmoq", en: "Put on", section: 18 },
  { uz: "Bir kiyib ko'rmoq", en: "Try on", section: 18 },

  // Bo'lim 19 - Prepositions D (continued)
  { uz: "Qutulmoq / xalos bo'lmoq", en: "Dispose of", section: 19 },
  { uz: "...dan mahrum qilingan", en: "Disqualified from", section: 19 },
  { uz: "Mamnun bo'lmagan", en: "Dissatisfied with", section: 19 },
  { uz: "Farqlamoq", en: "Distinguish between", section: 19 },
  { uz: "Taqsimlamoq", en: "Divide between/among", section: 19 },
  { uz: "Bo'lmoq", en: "Divide into/by", section: 19 },
  { uz: "Nimadir qilmoq / chora topmoq", en: "Do smth about", section: 19 },
  { uz: "Shubhalangan", en: "Doubtful about", section: 19 },
  { uz: "Tush ko'rmoq", en: "Dream about", section: 19 },
  { uz: "Xayol surmoq", en: "Dream of", section: 19 },
  { uz: "Kiyinmoq / kiyinib olgan", en: "Dressed in", section: 19 },
  { uz: "Xohishi baland", en: "Eager of", section: 19 },
  { uz: "...da samarali", en: "Efficient at", section: 19 },
  { uz: "S'ayi harakat", en: "(put) effort into smth", section: 19 },
  { uz: "Urg'u", en: "Emphasis on", section: 19 },
];

const sectionColors = {
  16: { bg: "#e8f4fd", border: "#3498db", badge: "#2980b9", label: "16 - Phrasal Verbs OUT" },
  17: { bg: "#fef9e7", border: "#f39c12", badge: "#e67e22", label: "17 - Prepositions D" },
  18: { bg: "#eafaf1", border: "#27ae60", badge: "#1e8449", label: "18 - Phrasal Verbs ON/OFF" },
  19: { bg: "#fdf2f8", border: "#8e44ad", badge: "#7d3c98", label: "19 - Prepositions D+" },
};

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [filterSection, setFilterSection] = useState("all");
  const [started, setStarted] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState([]);

  useEffect(() => {
    prepareQuestions();
  }, [filterSection]);

  function prepareQuestions() {
    let filtered = filterSection === "all"
      ? allQuestions
      : allQuestions.filter(q => q.section === Number(filterSection));
    setQuestions(shuffle(filtered));
    setCurrent(0);
    setInput("");
    setResult(null);
    setScore(0);
    setFinished(false);
    setShowAnswer(false);
    setWrongAnswers([]);
    setStarted(false);
  }

  function normalize(str) {
    return str.toLowerCase().replace(/[^a-z0-9\/\s]/g, "").trim();
  }

  function checkAnswer() {
    if (!input.trim()) return;
    const correct = normalize(questions[current].en);
    const userAns = normalize(input);
    const isCorrect = correct.split("/").some(part =>
      userAns.includes(part.trim()) || part.trim().includes(userAns)
    ) || userAns === correct;

    setResult(isCorrect ? "correct" : "wrong");
    if (isCorrect) {
      setScore(s => s + 1);
    } else {
      setWrongAnswers(prev => [...prev, questions[current]]);
    }
    setShowAnswer(true);
  }

  function next() {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent(c => c + 1);
      setInput("");
      setResult(null);
      setShowAnswer(false);
    }
  }

  function handleKey(e) {
    if (e.key === "Enter") {
      if (showAnswer) next();
      else checkAnswer();
    }
  }

  const q = questions[current];
  const sectionInfo = q ? sectionColors[q.section] : null;
  const percent = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  if (!started) {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", fontFamily: "'Segoe UI', sans-serif" }}>
        <div style={{ background: "white", borderRadius: "24px", padding: "40px", maxWidth: "500px", width: "100%", boxShadow: "0 20px 60px rgba(0,0,0,0.2)", textAlign: "center" }}>
          <div style={{ fontSize: "48px", marginBottom: "16px" }}>📚</div>
          <h1 style={{ fontSize: "28px", fontWeight: "800", color: "#2d3748", marginBottom: "8px" }}>English Quiz</h1>
          <p style={{ color: "#718096", marginBottom: "32px", fontSize: "16px" }}>Bo'lim 16, 17, 18, 19 — Phrasal Verbs & Prepositions</p>

          <p style={{ fontWeight: "700", color: "#4a5568", marginBottom: "12px", textAlign: "left" }}>Bo'limni tanlang:</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "28px" }}>
            {["all", "16", "17", "18", "19"].map(sec => (
              <button key={sec} onClick={() => setFilterSection(sec)}
                style={{ padding: "12px", borderRadius: "12px", border: `2px solid ${filterSection === sec ? "#667eea" : "#e2e8f0"}`, background: filterSection === sec ? "#667eea" : "white", color: filterSection === sec ? "white" : "#4a5568", fontWeight: "600", cursor: "pointer", fontSize: "14px", gridColumn: sec === "all" ? "1 / -1" : "auto" }}>
                {sec === "all" ? "Hammasi (16+17+18+19)" : `Bo'lim ${sec} — ${sectionColors[Number(sec)].label.split(" - ")[1]}`}
              </button>
            ))}
          </div>

          <div style={{ background: "#f7fafc", borderRadius: "12px", padding: "16px", marginBottom: "28px", textAlign: "left" }}>
            <p style={{ margin: "0 0 8px", color: "#4a5568", fontSize: "14px" }}>📊 Savollar soni:</p>
            {["all", "16", "17", "18", "19"].map(sec => {
              const count = sec === "all" ? allQuestions.length : allQuestions.filter(q => q.section === Number(sec)).length;
              return <p key={sec} style={{ margin: "4px 0", color: "#718096", fontSize: "13px" }}>• {sec === "all" ? "Jami" : `Bo'lim ${sec}`}: <strong>{count}</strong> ta savol</p>;
            })}
          </div>

          <button onClick={() => setStarted(true)}
            style={{ width: "100%", padding: "16px", background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: "14px", fontSize: "18px", fontWeight: "700", cursor: "pointer", boxShadow: "0 4px 15px rgba(102,126,234,0.4)" }}>
            Testni boshlash 🚀
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    const grade = percent >= 90 ? "🏆 Mukammal!" : percent >= 70 ? "🎉 Zo'r!" : percent >= 50 ? "👍 Yaxshi!" : "💪 Ko'proq mashq qiling!";
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", fontFamily: "'Segoe UI', sans-serif" }}>
        <div style={{ background: "white", borderRadius: "24px", padding: "40px", maxWidth: "520px", width: "100%", boxShadow: "0 20px 60px rgba(0,0,0,0.2)", textAlign: "center" }}>
          <div style={{ fontSize: "64px", marginBottom: "16px" }}>{percent >= 70 ? "🏆" : "📖"}</div>
          <h2 style={{ fontSize: "28px", fontWeight: "800", color: "#2d3748" }}>{grade}</h2>
          <div style={{ fontSize: "56px", fontWeight: "900", color: "#667eea", margin: "16px 0" }}>{score}/{questions.length}</div>
          <div style={{ background: "#f7fafc", borderRadius: "50px", height: "12px", marginBottom: "24px" }}>
            <div style={{ height: "100%", borderRadius: "50px", width: `${percent}%`, background: percent >= 70 ? "linear-gradient(90deg, #27ae60, #2ecc71)" : "linear-gradient(90deg, #e74c3c, #e67e22)", transition: "width 1s" }} />
          </div>
          <p style={{ color: "#718096", fontSize: "18px", marginBottom: "28px" }}>To'g'ri javoblar: {percent}%</p>

          {wrongAnswers.length > 0 && (
            <div style={{ background: "#fff5f5", borderRadius: "14px", padding: "16px", marginBottom: "24px", textAlign: "left" }}>
              <p style={{ fontWeight: "700", color: "#e53e3e", marginBottom: "10px" }}>❌ Xato javoblar:</p>
              {wrongAnswers.map((w, i) => (
                <div key={i} style={{ marginBottom: "8px", padding: "8px", background: "white", borderRadius: "8px", borderLeft: "3px solid #e53e3e" }}>
                  <p style={{ margin: 0, color: "#718096", fontSize: "13px" }}>{w.uz}</p>
                  <p style={{ margin: 0, color: "#2d3748", fontWeight: "600", fontSize: "14px" }}>→ {w.en}</p>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <button onClick={prepareQuestions}
              style={{ padding: "14px", background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: "12px", fontSize: "15px", fontWeight: "700", cursor: "pointer" }}>
              🔄 Qayta boshlash
            </button>
            <button onClick={() => { setFilterSection("all"); prepareQuestions(); setStarted(false); }}
              style={{ padding: "14px", background: "white", color: "#667eea", border: "2px solid #667eea", borderRadius: "12px", fontSize: "15px", fontWeight: "700", cursor: "pointer" }}>
              🏠 Bosh menyu
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", fontFamily: "'Segoe UI', sans-serif" }}>
      <div style={{ background: "white", borderRadius: "24px", padding: "32px", maxWidth: "520px", width: "100%", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
          <span style={{ background: sectionInfo.badge, color: "white", padding: "6px 14px", borderRadius: "20px", fontSize: "12px", fontWeight: "700" }}>
            Bo'lim {q.section}
          </span>
          <span style={{ color: "#718096", fontWeight: "600", fontSize: "14px" }}>{current + 1} / {questions.length}</span>
          <span style={{ color: "#27ae60", fontWeight: "700", fontSize: "14px" }}>✅ {score}</span>
        </div>

        {/* Progress bar */}
        <div style={{ background: "#e2e8f0", borderRadius: "50px", height: "8px", marginBottom: "28px" }}>
          <div style={{ height: "100%", borderRadius: "50px", width: `${((current) / questions.length) * 100}%`, background: "linear-gradient(90deg, #667eea, #764ba2)", transition: "width 0.3s" }} />
        </div>

        {/* Question */}
        <div style={{ background: sectionInfo.bg, border: `2px solid ${sectionInfo.border}`, borderRadius: "16px", padding: "28px", marginBottom: "24px", textAlign: "center" }}>
          <p style={{ color: "#718096", fontSize: "13px", marginBottom: "10px", fontWeight: "600" }}>O'ZBEKCHA → INGLIZCHA</p>
          <p style={{ fontSize: "22px", fontWeight: "800", color: "#2d3748", margin: 0, lineHeight: "1.4" }}>{q.uz}</p>
        </div>

        {/* Input */}
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Inglizcha javobni yozing..."
          disabled={showAnswer}
          autoFocus
          style={{ width: "100%", padding: "16px", fontSize: "16px", borderRadius: "12px", border: `2px solid ${showAnswer ? (result === "correct" ? "#27ae60" : "#e74c3c") : "#e2e8f0"}`, outline: "none", boxSizing: "border-box", marginBottom: "16px", background: showAnswer ? (result === "correct" ? "#f0fff4" : "#fff5f5") : "white", color: "#2d3748", fontWeight: "600" }}
        />

        {/* Feedback */}
        {showAnswer && (
          <div style={{ background: result === "correct" ? "#f0fff4" : "#fff5f5", border: `2px solid ${result === "correct" ? "#27ae60" : "#e74c3c"}`, borderRadius: "12px", padding: "16px", marginBottom: "16px", textAlign: "center" }}>
            <p style={{ margin: "0 0 6px", fontSize: "20px" }}>{result === "correct" ? "✅ To'g'ri!" : "❌ Noto'g'ri"}</p>
            {result === "wrong" && <p style={{ margin: 0, color: "#2d3748", fontWeight: "700", fontSize: "16px" }}>To'g'ri javob: <span style={{ color: "#27ae60" }}>{q.en}</span></p>}
          </div>
        )}

        {/* Buttons */}
        {!showAnswer ? (
          <button onClick={checkAnswer}
            style={{ width: "100%", padding: "16px", background: "linear-gradient(135deg, #667eea, #764ba2)", color: "white", border: "none", borderRadius: "12px", fontSize: "17px", fontWeight: "700", cursor: "pointer" }}>
            Tekshirish ✓
          </button>
        ) : (
          <button onClick={next}
            style={{ width: "100%", padding: "16px", background: "linear-gradient(135deg, #27ae60, #2ecc71)", color: "white", border: "none", borderRadius: "12px", fontSize: "17px", fontWeight: "700", cursor: "pointer" }}>
            {current + 1 >= questions.length ? "Natijani ko'rish 🏆" : "Keyingi savol →"}
          </button>
        )}
      </div>
    </div>
  );
}
