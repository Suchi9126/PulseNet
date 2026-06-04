import { DashboardLayout } from "@/app/components/layout/dashboard-layout";
import { HomePageContent } from "@/app/components/pages/home-page";

export default function Home() {
  return (
    <DashboardLayout headerStatus="connected">
      <HomePageContent />
    </DashboardLayout>
  );
  const [moodHistory, setMoodHistory] = useState<string[]>([
    "Mon: focused",
    "Tue: moderate",
    "Wed: confused",
    "Thu: focused",
    "Fri: calm focus",
  ]);
  const [questionFilter, setQuestionFilter] = useState("");

  useEffect(() => {
    setMood(loadJSON("pulsenet_mood", "focused"));
    setAttention(loadJSON("pulsenet_attention", 82));
    setFeedback(loadJSON("pulsenet_feedback", []));
    setQuestions(loadJSON("pulsenet_questions", []));
    setNotes(loadJSON("pulsenet_notes", []));
    setMoodHistory(loadJSON("pulsenet_mood_history", [
      "Mon: focused",
      "Tue: moderate",
      "Wed: confused",
      "Thu: focused",
      "Fri: calm focus",
    ]));
  }, []);

  useEffect(() => saveJSON("pulsenet_mood", mood), [mood]);
  useEffect(() => saveJSON("pulsenet_attention", attention), [attention]);
  useEffect(() => saveJSON("pulsenet_feedback", feedback), [feedback]);
  useEffect(() => saveJSON("pulsenet_questions", questions), [questions]);
  useEffect(() => saveJSON("pulsenet_notes", notes), [notes]);
  useEffect(() => saveJSON("pulsenet_mood_history", moodHistory), [moodHistory]);

  useEffect(() => {
    setMoodHistory((prev) => [`${new Date().toLocaleDateString([], { weekday: "short" })}: ${mood}`, ...prev].slice(0, 7));
  }, [mood]);

  const assistantMessage = useMemo(() => {
    if (mood === "drowsy") return "You seem tired. A short reset will help your retention.";
    if (mood === "distracted") return "You are drifting a little. Bring your attention back to the center.";
    if (mood === "confused") return "This concept likely needs one more example.";
    if (mood === "moderate") return "Your focus is stable. Keep the same calm pace.";
    return "You are steady. Keep your current pace and stay on this concept.";
  }, [mood]);

  const summary = useMemo(
    () => buildWeeklySummary({ mood, attention, feedback, questions, notes }),
    [mood, attention, feedback, questions, notes]
  );

  const badges = useMemo(
    () =>
      getAchievementBadges({
        attention,
        feedbackCount: feedback.length,
        questionCount: questions.length,
        notesCount: notes.length,
      }),
    [attention, feedback.length, questions.length, notes.length]
  );

  const badgeProgress = useMemo(
    () =>
      getBadgeProgress({
        attention,
        feedbackCount: feedback.length,
        questionCount: questions.length,
        notesCount: notes.length,
      }),
    [attention, feedback.length, questions.length, notes.length]
  );

  const addFeedback = (type: SavedFeedback["type"]) => {
    const item = { type, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setFeedback((prev) => [item, ...prev].slice(0, 6));
    if (type === "Too Fast") setMood("distracted");
    if (type === "Didn't Understand") setMood("confused");
    if (type === "Need Example") setMood("moderate");
    if (type === "Repeat Concept") setMood("focused");
  };

  const addQuestion = (text: string) => {
    if (!text.trim()) return;
    const item = { text: text.trim(), time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
    setQuestions((prev) => [item, ...prev].slice(0, 6));
    setMood("confused");
  };

  const addNote = (title: string, body: string) => {
    const item = {
      title: title.trim(),
      body: body.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setNotes((prev) => [item, ...prev].slice(0, 6));
  };

  const editNote = (index: number, title: string, body: string) => {
    setNotes((prev) => prev.map((n, i) => (i === index ? { ...n, title, body, time: n.time } : n)));
  };

  const deleteNote = (index: number) => {
    setNotes((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    #1<main className="min-h-screen overflow-hidden bg-[#0F172A] text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(109,94,243,0.26),transparent_35%),radial-gradient(circle_at_top_right,rgba(125,211,252,0.18),transparent_28%),radial-gradient(circle_at_bottom,rgba(103,232,249,0.12),transparent_30%)]" />
      <div className="fixed inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:80px_80px]" />
      <FloatingDock active={active} setActive={setActive} />

      <div className="relative mx-auto max-w-7xl px-6 py-8 pl-24">
        <header className="mb-8 flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur-xl">
          <div>
            <div className="text-xs uppercase tracking-[0.4em] text-slate-300">PulseNet</div>
            <h1 className="mt-2 text-2xl font-semibold text-white">Student Dashboard</h1>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
            Ambient AI Workspace
          </div>
        </header>

        {active === "live" && (
          <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-6">
              <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
                  <div className="mb-6 text-sm uppercase tracking-[0.3em] text-slate-300">Live Focus</div>
                  <AttentionOrb level={attention} mood={toOrbMood(mood)} />
                </div>
                <AIFigurine state={mood} message={assistantMessage} />
              </div>
              <MiniMetrics />
              <FocusTimeline />
            </div>
            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                <div className="mb-4 text-sm uppercase tracking-[0.3em] text-slate-300">AI Focus Assistant</div>
                <div className="space-y-3 text-sm text-slate-100">
                  <div>{assistantMessage}</div>
                  <div>Focus streak: 18 minutes.</div>
                  <div>Engagement score: {Math.round(attention * 0.98)}.</div>
                </div>
              </div>
              <BreakReminder />
              <BreakCountdown />
              <QuickFeedback onPick={addFeedback} />
              <FeedbackSummary feedback={feedback} />
              <AchievementBadges badges={badges} />
              <AnimatedRecommendations mood={mood} />
            </div>
          </section>
        )}

        {active === "understanding" && (
          <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-6">
              <UnderstandingCenter />
              <ConfusionMeter />
              <AnonymousQuestionBox onSubmitQuestion={addQuestion} />
              <MoodInsight moods={moodHistory} />
              <QuestionSearch value={questionFilter} onChange={setQuestionFilter} />
              <TaggedQuestions questions={questions} filter={questionFilter} />
            </div>
            <div className="space-y-6">
              <DoubtPanel />
              <NotesPanel onSave={addNote} />
              <SavedNotesList notes={notes} onEdit={editNote} onDelete={deleteNote} />
              <FilteredQuestions questions={questions} filter={questionFilter} />
            </div>
          </section>
        )}

        {active === "insights" && (
          <section className="grid gap-6 xl:grid-cols-[1fr_1fr]">
            <div className="space-y-6">
              <InsightsPanel />
              <AttentionVsComprehension />
              <SessionHistory />
              <WeeklySummary summary={summary} />
            </div>
            <div className="space-y-6">
              <StudyRecommendations />
              <EmotionTrends />
              <MoodTrends />
              <MoodHistory moods={moodHistory} />
              <FocusHeatmap />
            </div>
          </section>
        )}

        {active === "settings" && (
          <section className="grid gap-6 lg:grid-cols-2">
            <SettingsPanel />
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
              <div className="text-sm uppercase tracking-[0.3em] text-slate-300">Profile</div>
              <div className="mt-4 text-sm text-slate-200">Avatar, preferences, and device sync controls can live here.</div>
              <div className="mt-6 space-y-3 text-sm text-slate-200">
                <div>Camera: Active</div>
                <div>Microphone: Active</div>
                <div>Notifications: Smart reminders on</div>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
