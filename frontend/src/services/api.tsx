import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const runAutoCode = async (payload: {
  repo_link: string;
  user_question: string;
  use_existing?: boolean;
}) => {
  const res = await axios.post(`${API_BASE_URL}/autocodeai/autocodenexus`, payload);
  return res.data;
};