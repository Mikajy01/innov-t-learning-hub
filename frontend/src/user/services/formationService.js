import axios from "../../api/axiosInstance";

export const getFormations = async () => {
  const response = await axios.get("/formations");
  return response.data;
};
export const getFormationDetail = async (id) => {
  const response = await axios.get(`/formations/${id}`);
  return response.data;
};
