// import { createSimpleRestDataProvider } from "@refinedev/rest/simple-rest";
// import { API_URL } from "./constants";
// export const { dataProvider, kyInstance } = createSimpleRestDataProvider({
//   apiURL: API_URL,
// });

import { BaseRecord, DataProvider, GetListResponse, GetListParams } from "@refinedev/core";
import { Subject } from "@/types";

const subjects: BaseRecord[] = [
  {
    id: "1",
    code: "CS101",
    name: "Introduction to Computer Science",
    description: "An introduction to programming, algorithms, and core computer science concepts.",
    department: "CS",
    createdAt: "2026-01-15T09:00:00.000Z",
  },
  {
    id: "2",
    code: "MATH201",
    name: "Linear Algebra",
    description: "A study of vectors, matrices, and linear transformations with practical applications.",
    department: "Math",
    createdAt: "2026-01-16T09:00:00.000Z",
  },
  {
    id: "3",
    code: "ENG110",
    name: "Academic Writing",
    description: "Practice in research, clear argumentation, and academic writing.",
    department: "English",
    createdAt: "2026-01-17T09:00:00.000Z",
  },
] satisfies Subject[];

export const dataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({
    resource,
  }: GetListParams): Promise<GetListResponse<TData>> => {
    if (resource !== "subjects") return { data: [] as TData[], total: 0 };

    return {
      data: subjects as TData[],
      total: subjects.length,
    };
  },

  getOne: async () => {
    throw new Error("This function is not provided in mock");
  },
  create: async () => {
    throw new Error("This function is not provided in mock");
  },
  update: async () => {
    throw new Error("This function is not provided in mock");
  },
  deleteOne: async () => {
    throw new Error("This function is not provided in mock");
  },

  getApiUrl: () => "",
};
