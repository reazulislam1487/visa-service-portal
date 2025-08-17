export const saveApplication = (data: any) => {
  localStorage.setItem("application", JSON.stringify(data));
};

export const loadApplication = () => {
  const saved = localStorage.getItem("application");
  return saved ? JSON.parse(saved) : {};
};
