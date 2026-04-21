import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ATSScoreCard from "../components/ATSScoreCard";
import InterviewQuestionList from "../components/InterviewQuestionList";
import SkillRecommendationPanel from "../components/SkillRecommendationPanel";
import { getAtsScore, getInterviewQuestions, getRecommendations } from "../services/studentService";

function ATSScorePage() {
  const { jobId } = useParams();
  const [score, setScore] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [questions, setQuestions] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadData = async () => {
      try {
        const [scoreData, recommendationData, questionData] = await Promise.all([
          getAtsScore(jobId),
          getRecommendations(jobId),
          getInterviewQuestions(jobId)
        ]);
        setScore(scoreData);
        setRecommendations(recommendationData);
        setQuestions(questionData);
      } catch (err) {
        setError(err.message);
      }
    };
    loadData();
  }, [jobId]);

  if (error) {
    return <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</p>;
  }

  if (!score || !recommendations || !questions) {
    return <p className="text-slate-600">Loading ATS insights...</p>;
  }

  return (
    <div className="space-y-6">
      <ATSScoreCard data={score} />
      <SkillRecommendationPanel data={recommendations} />
      <InterviewQuestionList data={questions} />
    </div>
  );
}

export default ATSScorePage;
