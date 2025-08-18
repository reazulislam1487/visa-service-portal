// src/utils/localStorageHelpers.ts

export interface ApplicationData {
  name: string;
  passportNo: string;
  visaType: string;
  progress?: string[]; // optional field for steps
}

export const saveApplication = (data: ApplicationData) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("application", JSON.stringify(data));
  }
};

export const loadApplication = (): ApplicationData | null => {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem("application");
    return saved ? (JSON.parse(saved) as ApplicationData) : null;
  }
  return null;
};
