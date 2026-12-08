export type PolicySection = {
  id: string;
  title: string;
  html: string;
};

export type StorePolicy = {
  title: string;
  intro: string;
  sections: PolicySection[];
  updated: string;
};
