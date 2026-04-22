import { useNavigate } from "react-router-dom";

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(-1)}
      className="bg-orange-500 px-5 py-2 rounded-lg hover:bg-orange-600 transition mb-6"
    >
      ⬅ Back
    </button>
  );
};

export default BackButton;
