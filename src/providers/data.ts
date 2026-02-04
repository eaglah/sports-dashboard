import { createSimpleRestDataProvider } from "@refinedev/rest/simple-rest";

export const { dataProvider, kyInstance } = createSimpleRestDataProvider({
  apiURL: "/api/espn/apis/site/v2",
});
