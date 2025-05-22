import axios from "../../api/axiosInstance";

export const getFormations = async () => {
  const response = await axios.get("/formations");
  return response.data;
};
