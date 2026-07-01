import { http } from "../../../core/services/api.service";

const ENDPOINT = "/rules";

/**
 * Get all rules
 */
export const getRules = async () => {
  const res = await http.get(ENDPOINT);
  return res;
};

/**
 * Create new rule
 */
export const createRule = async (data) => {
  const res = await http.post(ENDPOINT, data);
  return res.data;
};

/**
 * Update rule
 */
export const updateRule = async (id, data) => {
  const res = await http.put(`${ENDPOINT}/${id}`, data);
  return res.data;
};

/**
 * Delete rule
 */
export const deleteRule = async (id) => {
  const res = await http.delete(`${ENDPOINT}/${id}`);
  return res.data;
};

export const getOperators = async (id) => {
  const res = await http.get(`${ENDPOINT}/operators`);
  return res.data;
};
