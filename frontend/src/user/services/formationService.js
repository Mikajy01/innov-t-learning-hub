import axios from "../../api/axiosInstance";

export const getFormations = async (filters = {}) => {
  const { domaineFilter, niveau, upcoming, types, q } = filters;

  const params = {};
  if (domaineFilter && domaineFilter.toLowerCase() !== "all") {
    params.domaines = Array.isArray(domaineFilter)
      ? domaineFilter.join(",")
      : String(domaineFilter);
  }
  if (niveau) params.niveau = niveau;
  if (Array.isArray(types) && types.length) params.types = types.join(",");
  if (typeof upcoming === "boolean") params.upcoming = upcoming;
  if (q) params.q = q;

  const response = await axios.get("/formations", { params });
  return response.data;
};
export const getFormationDetail = async (id) => {
  const response = await axios.get(`/formations/${id}`);
  return response.data;
};
