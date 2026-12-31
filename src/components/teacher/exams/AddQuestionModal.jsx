import { useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-hot-toast";
import { createQuestion } from "@/store/teacher/teacherThunks";

const emptyForm = {
  question_text: "",
  question_type: "mcq",
  marks: 1,
  options: ["", "", "", ""],
  correct_answer: "",
  answer_text: "",
};

const inputClass = "w-full px-3 py-2 border border-gray-200 rounded-lg text-sm";

export default function AddQuestionModal({ exam, onClose }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const change = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const changeOption = (index, value) => {
    setForm((prev) => ({
      ...prev,
      options: prev.options.map((o, i) => (i === index ? value : o)),
      // option badalne par purana sahi jawab hata do
      correct_answer: prev.correct_answer === prev.options[index] ? "" : prev.correct_answer,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const isMcq = form.question_type === "mcq";
    const options = form.options.map((o) => o.trim()).filter(Boolean);

    if (!form.question_text.trim()) return toast.error("Question likhein");
    if (!Number.isInteger(Number(form.marks)) || Number(form.marks) < 1) {
      return toast.error("Marks 1 ya zyada hon");
    }
    if (isMcq && options.length < 2) return toast.error("Kam se kam 2 options likhein");
    if (isMcq && !form.correct_answer) return toast.error("Sahi jawab select karein");

    const data = {
      exam: exam.id,
      question_text: form.question_text.trim(),
      question_type: form.question_type,
      marks: Number(form.marks),
      ...(isMcq
        ? { options, correct_answer: form.correct_answer.trim() }
        : { answer_text: form.answer_text.trim() }),
    };

    setSaving(true);
    try {
      await dispatch(createQuestion(data)).unwrap();
      toast.success("Question add ho gaya");
      setForm(emptyForm);
    } catch (err) {
      toast.error(err || "Question add nahi hua");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <form
        noValidate
        onSubmit={submit}
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl p-6 space-y-3"
      >
        <h3 className="text-lg font-bold text-gray-900">
          Add Question: {exam.name} ({exam.total_marks} marks)
        </h3>

        <textarea
          name="question_text"
          value={form.question_text}
          onChange={change}
          rows={3}
          placeholder="Question"
          className={inputClass}
        />

        <select name="question_type" value={form.question_type} onChange={change} className={inputClass}>
          <option value="mcq">MCQ</option>
          <option value="short">Short</option>
          <option value="long">Long</option>
        </select>

        <label className="block text-sm text-gray-700">
          Marks
          <input type="number" min="1" name="marks" value={form.marks} onChange={change} className={inputClass} />
        </label>

        {form.question_type === "mcq" ? (
          <>
            {form.options.map((option, i) => (
              <input
                key={i}
                value={option}
                onChange={(e) => changeOption(i, e.target.value)}
                placeholder={`Option ${i + 1}`}
                className={inputClass}
              />
            ))}
            <select name="correct_answer" value={form.correct_answer} onChange={change} className={inputClass}>
              <option value="">Sahi jawab select karein</option>
              {form.options.filter((o) => o.trim()).map((o, i) => (
                <option key={i} value={o}>{o}</option>
              ))}
            </select>
          </>
        ) : (
          <textarea
            name="answer_text"
            value={form.answer_text}
            onChange={change}
            rows={3}
            placeholder="Model answer (optional)"
            className={inputClass}
          />
        )}

        <div className="flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2 text-sm bg-gray-100 rounded-lg">
            Close
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-4 py-2 text-sm text-white bg-purple-600 rounded-lg disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Question"}
          </button>
        </div>
      </form>
    </div>
  );
}