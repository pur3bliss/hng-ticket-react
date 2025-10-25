export const allowedStatuses = ["open","in_progress","closed"];

export function validateTicket(data){
  const errors = {};
  if(!data.title || !data.title.trim()) errors.title = "Title is required";
  if(!data.status) errors.status = "Status is required";
  if(data.status && !allowedStatuses.includes(data.status)) errors.status = "Invalid status";
  if(data.description && data.description.length > 2000) errors.description = "Description too long";
  return errors;
}

export function validateAuth({ name, email, password }){
  const errors = {};
  if(name !== undefined && (!name || !name.trim())) errors.name = "Name required";
  if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Valid email required";
  if(!password || password.length < 6) errors.password = "Password must be at least 6 characters";
  return errors;
}
