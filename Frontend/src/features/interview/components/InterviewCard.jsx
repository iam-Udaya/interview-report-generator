const InterviewCard = ({ title, date, matchScore, onClick }) => {
  return (
    <div className="rounded-xl border border-white/10 bg-[#141821] p-6 transition hover:border-pink-500/50 hover:shadow-lg hover:shadow-pink-500/10"
    onClick={onClick}
    >
      <h3 className="text-3xl font-bold leading-tight text-white">
        {title}
      </h3>

      <p className="mt-3 text-gray-300">
        Generated on {date}
      </p>

      <p className="mt-3 font-semibold text-pink-500">
        Match Score: {matchScore}%
      </p>
    </div>
  );
};

export default InterviewCard;