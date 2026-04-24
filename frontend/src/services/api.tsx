import axios from "axios";

const API_BASE = "http://localhost:8081/autocodeai";

export const runAutoCode = async (payload: {
  repo_link: string;
  user_question: string;
  use_existing?: boolean;
}) => {
  const res = await axios.post(`${API_BASE}/autocodenexus`, payload);
  return res.data;
};