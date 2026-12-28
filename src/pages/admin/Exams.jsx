// src/modules/admin/pages/Exams.jsx
import { useState, useEffect, useCallback } from "react";
import { Plus, X, RefreshCw, AlertCircle, CheckCircle, BookOpen, Award, FileQuestion, PenTool, Sparkles } from "lucide-react";
import PageHeader from "@/components/layouts/PageHeader";
import Button from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

import { FadeIn } from "@/components/admin/animations/index.jsx";

import ConfirmDialog from "@/components/admin/common/ConfirmModal";
import * as academicsEndpoints from "@/api/academics.api";
import * as examsEndpoints from "@/api/exams.api";
import * as usersEndpoints from "@/api/users.api";
import ExamsTab from "@/components/admin/exams/ExamsTab";
import GradeScaleTab from "@/components/admin/exams/GradeScaleTab";
import QuestionsTab from "@/components/admin/exams/QuestionsTab";
import StudentAnswersTab from "@/components/admin/exams/StudentAnswersTab";
import AiAutoCheckingTab from "@/components/admin/exams/AiAutoCheckingTab";


// ============= MAIN COMPONENT =============
const Exams = () => {
  // ---- Tab State ----
  const [activeTab, setActiveTab] = useState("exams");
  
  // ---- Shared State ----
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  const [saving] = useState(false);
  const [toast, setToast] = useState(null);
  
  // ---- Exams State ----
  const [exams, setExams] = useState([]);
  const [, setClasses] = useState([]);
  const [, setSubjects] = useState([]);
  const [, setTeachers] = useState([]);
  const [loadingExams, setLoadingExams] = useState(true);
  const [examsError, setExamsError] = useState(false);
  const [examsErrorMessage, setExamsErrorMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  
  // ---- Grade Scale State ----
  const [grades, setGrades] = useState([]);
  const [loadingGrades, setLoadingGrades] = useState(true);
  const [gradesError, setGradesError] = useState(false);
  const [gradesErrorMessage, setGradesErrorMessage] = useState("");
  const [gradeSearchTerm, setGradeSearchTerm] = useState("");
  const [gradeCurrentPage, setGradeCurrentPage] = useState(1);
  
  // ---- Questions State ----
  const [questions, setQuestions] = useState([]);
  const [loadingQuestions, setLoadingQuestions] = useState(true);
  const [questionsError, setQuestionsError] = useState(false);
  const [questionsErrorMessage, setQuestionsErrorMessage] = useState("");
  const [questionSearchTerm, setQuestionSearchTerm] = useState("");
  const [questionCurrentPage, setQuestionCurrentPage] = useState(1);
  
  // ---- Student Answers State ----
  const [studentAnswers, setStudentAnswers] = useState([]);
  const [loadingAnswers, setLoadingAnswers] = useState(true);
  const [answersError, setAnswersError] = useState(false);
  const [answersErrorMessage, setAnswersErrorMessage] = useState("");
  const [answerSearchTerm, setAnswerSearchTerm] = useState("");
  const [answerCurrentPage, setAnswerCurrentPage] = useState(1);
  
  // ---- AI Auto Checking State ----
  const [aiChecks, setAiChecks] = useState([]);
  const [loadingAiChecks, setLoadingAiChecks] = useState(true);
  const [aiChecksError, setAiChecksError] = useState(false);
  const [aiChecksErrorMessage, setAiChecksErrorMessage] = useState("");
  const [aiSearchTerm, setAiSearchTerm] = useState("");
  const [aiCurrentPage, setAiCurrentPage] = useState(1);
  
  const pageSize = 10;

  // ============= EFFECTS =============
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = () => {
    fetchExams();
    fetchClasses();
    fetchSubjects();
    fetchTeachers();
    fetchGrades();
    fetchQuestions();
    fetchStudentAnswers();
    fetchAiChecks();
  };

  // ============= TOAST =============
  const showToast = useCallback((message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  // ============= EXAMS API =============
  const fetchExams = async () => {
    setLoadingExams(true);
    setExamsError(false);
    setExamsErrorMessage("");
    try {
      const response = await examsEndpoints.fetchExams();
      const data = response.data?.results || response.data || [];
      setExams(data);
    } catch (error) {
      console.error("Failed to fetch exams:", error);
      setExamsError(true);
      setExamsErrorMessage(error.response?.data?.detail || "Failed to load exams");
      setExams([]);
    } finally {
      setLoadingExams(false);
    }
  };

  const fetchClasses = async () => {
    try {
      const response = await academicsEndpoints.fetchClasses();
      const data = response.data?.results || response.data || [];
      setClasses(data);
    } catch (error) {
      console.error("Failed to fetch classes:", error);
    }
  };

  const fetchSubjects = async () => {
    try {
      const response = await academicsEndpoints.fetchSubjects();
      const data = response.data?.results || response.data || [];
      setSubjects(data);
    } catch (error) {
      console.error("Failed to fetch subjects:", error);
    }
  };

  const fetchTeachers = async () => {
    try {
      const response = await usersEndpoints.fetchTeachers();
      const data = response.data?.results || response.data || [];
      setTeachers(data);
    } catch (error) {
      console.error("Failed to fetch teachers:", error);
    }
  };

  // ============= GRADE SCALE API =============
  const fetchGrades = async () => {
    setLoadingGrades(true);
    setGradesError(false);
    setGradesErrorMessage("");
    try {
      const response = await examsEndpoints.fetchGradeScale();
      const data = response.data?.results || response.data || [];
      setGrades(data);
    } catch (error) {
      console.error("Failed to fetch grade scale:", error);
      setGradesError(true);
      setGradesErrorMessage(error.response?.data?.detail || "Failed to load grade scale");
      setGrades([]);
    } finally {
      setLoadingGrades(false);
    }
  };

  // ============= QUESTIONS API =============
  const fetchQuestions = async () => {
    setLoadingQuestions(true);
    setQuestionsError(false);
    setQuestionsErrorMessage("");
    try {
      const response = await examsEndpoints.fetchQuestions();
      const data = response.data?.results || response.data || [];
      setQuestions(data);
    } catch (error) {
      console.error("Failed to fetch questions:", error);
      setQuestionsError(true);
      setQuestionsErrorMessage(error.response?.data?.detail || "Failed to load questions");
      setQuestions([]);
    } finally {
      setLoadingQuestions(false);
    }
  };

  // ============= STUDENT ANSWERS API =============
  const fetchStudentAnswers = async () => {
    setLoadingAnswers(true);
    setAnswersError(false);
    setAnswersErrorMessage("");
    try {
      const response = await examsEndpoints.fetchStudentAnswers();
      const data = response.data?.results || response.data || [];
      setStudentAnswers(data);
    } catch (error) {
      console.error("Failed to fetch student answers:", error);
      setAnswersError(true);
      setAnswersErrorMessage(error.response?.data?.detail || "Failed to load student answers");
      setStudentAnswers([]);
    } finally {
      setLoadingAnswers(false);
    }
  };

  // ============= AI AUTO CHECKING API =============
  const fetchAiChecks = async () => {
    setLoadingAiChecks(true);
    setAiChecksError(false);
    setAiChecksErrorMessage("");
    try {
      const response = await examsEndpoints.fetchAiAutoChecking();
      const data = response.data?.results || response.data || [];
      setAiChecks(data);
    } catch (error) {
      console.error("Failed to fetch AI checks:", error);
      setAiChecksError(true);
      setAiChecksErrorMessage(error.response?.data?.detail || "Failed to load AI checks");
      setAiChecks([]);
    } finally {
      setLoadingAiChecks(false);
    }
  };

  // ============= HELPER FUNCTIONS =============
  const getClassName = (exam) => {
    if (!exam) return "—";
    const name = exam.class_name || exam.class_obj;
    if (typeof name === 'string') return name;
    if (name && typeof name === 'object' && name.name) return name.name;
    return "—";
  };

  const getSubjectName = (exam) => {
    if (!exam) return "—";
    const name = exam.subject_name || exam.subject;
    if (typeof name === 'string') return name;
    if (name && typeof name === 'object' && name.name) return name.name;
    return "—";
  };

  const getTeacherName = (exam) => {
    if (!exam) return "—";
    const name = exam.teacher_name || exam.teacher;
    if (typeof name === 'string') return name;
    if (name && typeof name === 'object' && name.name) return name.name;
    return "—";
  };

  const getStudentName = (item) => {
    if (!item) return "—";
    const name = item.student || item.student_name;
    if (typeof name === 'string') return name;
    if (name && typeof name === 'object' && name.name) return name.name;
    return "—";
  };

  const getExamName = (item) => {
    if (!item) return "—";
    const name = item.exam || item.exam_name;
    if (typeof name === 'string') return name;
    if (name && typeof name === 'object' && name.name) return name.name;
    return "—";
  };

  const openDetail = (item) => {
    setSelectedItem(item);
    setDetailModalOpen(true);
  };

  const closeDetailModal = () => {
    setDetailModalOpen(false);
    setSelectedItem(null);
  };

  const clearFilters = () => {
    setFilterStatus("all");
    setFilterType("all");
    setSearchTerm("");
  };

  // ============= TAB CONFIGURATION =============
  const tabs = [
    { id: "exams", label: "Exams", icon: <BookOpen className="w-4 h-4" />, count: exams.length },
    { id: "grade-scale", label: "Grade Scale", icon: <Award className="w-4 h-4" />, count: grades.length },
    { id: "questions", label: "Questions", icon: <FileQuestion className="w-4 h-4" />, count: questions.length },
    { id: "student-answers", label: "Student Answers", icon: <PenTool className="w-4 h-4" />, count: studentAnswers.length },
    { id: "ai-auto-checking", label: "AI Auto Check", icon: <Sparkles className="w-4 h-4" />, count: aiChecks.length },
  ];

  // ============= MAIN RETURN =============
  return (
    <FadeIn>
      <div className="space-y-6 px-4 sm:px-6 lg:px-8">
        <PageHeader 
          title="Exam Management"
          subtitle="Manage exams, grading scale, questions, and AI auto-checking"
          breadcrumbs={["Admin", "Exam Management"]}
          action={
            <div className="flex flex-wrap items-center gap-2.5">
              <Button variant="outline" onClick={fetchAllData} className="flex items-center gap-2">
                <RefreshCw className="w-4 h-4" />
                Refresh
              </Button>
              <Button variant="primary" onClick={() => {
                  if (activeTab === "exams") {
                    // openAddExam();
                  } else if (activeTab === "grade-scale") {
                    // openAddGrade();
                  } else if (activeTab === "questions") {
                    // openAddQuestion();
                  }
                }} className="flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add {activeTab === "exams" ? "Exam" : activeTab === "grade-scale" ? "Grade" : activeTab === "questions" ? "Question" : "Item"}
              </Button>
            </div>
          }
        />

        {/* Tabs */}
        <div className="border-b border-gray-200 overflow-x-auto">
          <nav className="-mb-px flex gap-2 sm:gap-4 min-w-max" aria-label="Tabs">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    pb-3 px-3 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap
                    ${isActive 
                      ? "border-blue-600 text-blue-600" 
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                    }
                  `}
                >
                  {tab.icon}
                  {tab.label}
                  <Badge className={isActive ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600"}>
                    {tab.count}
                  </Badge>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === "exams" && (
          <ExamsTab 
            exams={exams} 
            loading={loadingExams} 
            error={examsError} 
            errorMessage={examsErrorMessage}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            filterStatus={filterStatus}
            setFilterStatus={setFilterStatus}
            filterType={filterType}
            setFilterType={setFilterType}
            showFilters={showFilters}
            setShowFilters={setShowFilters}
            hasActiveFilters={filterStatus !== "all" || filterType !== "all" || searchTerm}
            clearFilters={clearFilters}
            pageSize={pageSize}
            openAddExam={() => {}}
            openEditExam={() => {}}
            openDetail={openDetail}
            setDeletingItem={setDeletingItem}
            getSubjectName={getSubjectName}
            getClassName={getClassName}
            getTeacherName={getTeacherName}
            fetchExams={fetchExams}
          />
        )}

        {activeTab === "grade-scale" && (
          <GradeScaleTab 
            grades={grades}
            loading={loadingGrades}
            error={gradesError}
            errorMessage={gradesErrorMessage}
            searchTerm={gradeSearchTerm}
            setSearchTerm={setGradeSearchTerm}
            currentPage={gradeCurrentPage}
            setCurrentPage={setGradeCurrentPage}
            pageSize={pageSize}
            openAddGrade={() => {}}
            openEditGrade={() => {}}
            openDetail={openDetail}
            setDeletingItem={setDeletingItem}
            fetchGrades={fetchGrades}
          />
        )}

        {activeTab === "questions" && (
          <QuestionsTab 
            questions={questions}
            loading={loadingQuestions}
            error={questionsError}
            errorMessage={questionsErrorMessage}
            searchTerm={questionSearchTerm}
            setSearchTerm={setQuestionSearchTerm}
            currentPage={questionCurrentPage}
            setCurrentPage={setQuestionCurrentPage}
            pageSize={pageSize}
            openAddQuestion={() => {}}
            openEditQuestion={() => {}}
            openDetail={openDetail}
            setDeletingItem={setDeletingItem}
            getExamName={getExamName}
          />
        )}

        {activeTab === "student-answers" && (
          <StudentAnswersTab 
            studentAnswers={studentAnswers}
            loading={loadingAnswers}
            error={answersError}
            errorMessage={answersErrorMessage}
            searchTerm={answerSearchTerm}
            setSearchTerm={setAnswerSearchTerm}
            currentPage={answerCurrentPage}
            setCurrentPage={setAnswerCurrentPage}
            pageSize={pageSize}
            openDetail={openDetail}
            setDeletingItem={setDeletingItem}
            getStudentName={getStudentName}
            getExamName={getExamName}
            getQuestionText={() => {}}
          />
        )}

        {activeTab === "ai-auto-checking" && (
          <AiAutoCheckingTab 
            aiChecks={aiChecks}
            loading={loadingAiChecks}
            error={aiChecksError}
            errorMessage={aiChecksErrorMessage}
            searchTerm={aiSearchTerm}
            setSearchTerm={setAiSearchTerm}
            currentPage={aiCurrentPage}
            setCurrentPage={setAiCurrentPage}
            pageSize={pageSize}
            openDetail={openDetail}
            setDeletingItem={setDeletingItem}
            getStudentName={getStudentName}
            getExamName={getExamName}
          />
        )}
      </div>

      {/* Detail Modal */}
      {detailModalOpen && selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={closeDetailModal} />
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
            <div className="relative px-6 py-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-t-2xl">
              <button onClick={closeDetailModal} className="absolute top-4 right-4 p-1.5 rounded-lg bg-white/20 text-white hover:bg-white/30 transition-colors">
                <X className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                  {selectedItem.name?.charAt(0).toUpperCase() || 
                   selectedItem.grade?.charAt(0).toUpperCase() || 
                   selectedItem.question_text?.charAt(0).toUpperCase() || "?"}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {selectedItem.name || 
                     `Grade ${selectedItem.grade}` || 
                     selectedItem.question_text?.substring(0, 30) || 
                     "Details"}
                  </h3>
                  <p className="text-sm text-white/80">{activeTab.replace("-", " ").toUpperCase()}</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                {JSON.stringify(selectedItem, null, 2)}
              </pre>
            </div>

            <div className="px-6 py-4 border-t border-gray-100 flex justify-end bg-gray-50/50 rounded-b-2xl">
              <Button variant="primary" onClick={closeDetailModal}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deletingItem && (
        <ConfirmDialog
          open={true}
          title="Delete this item?"
          message={`This action cannot be undone.`}
          confirmLabel="Delete"
          onConfirm={async () => {
            setDeletingItem(null);
            showToast("Deleted successfully", "success");
          }}
          onCancel={() => setDeletingItem(null)}
          loading={saving}
        />
      )}

      {/* Toast */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 ${toast.type === "success" ? "bg-emerald-600" : toast.type === "error" ? "bg-red-600" : "bg-blue-600"} text-white text-sm px-5 py-3 rounded-xl shadow-xl animate-in slide-in-from-bottom-4 duration-300 flex items-center gap-2`}>
          {toast.type === "success" && <CheckCircle className="w-4 h-4" />}
          {toast.type === "error" && <AlertCircle className="w-4 h-4" />}
          {toast.message}
        </div>
      )}
    </FadeIn>
  );
};

export default Exams;