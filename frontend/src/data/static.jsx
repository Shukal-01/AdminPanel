export const modalTypes = {
  add: "add",
  edit: "edit",
  view: "view",
  delete: "delete",
};

export const fetchMethods = {
  post: "POST",
  put: "PUT",
  get: "GET",
  delete: "DELETE",
};

export const bhksData = ["1BHK", "2BHK", "3BHK", "4BHK", "5BHK+"];
export const businessTypes = [
  "Business Type1",
  "Business Type2",
  "Business Type3",
  "Business Type4",
];
export const isFurnished = [
  "not furnished",
  "semi furnished",
  "full furnished",
];
export const roomSharing = ["1", "2", "3", "4", "5+"];
export const gender = ["girl", "boy", "other", "any"];
export const isForSelling = ["Yes", "No"];

export const propertyStatuses = [
  { id: "pending", name: "Pending" },
  { id: "verified", name: "Verified" },
  { id: "rejected", name: "Rejected" },
];

export const hiddenFromFieldWorker = [
  { id: "true", name: "Hidden" },
  { id: "false", name: "Visible" },
];

export const hiddenFromViewer = [
  { id: "true", name: "Hidden" },
  { id: "false", name: "Visible" },
];

// Function to convert an array into an object with unique IDs
export function convertToMapWithIds(data) {
  return data.map((item, index) => {
    return { id: `id_${index + 1}`, name: item };
  }, {});
}

// Example usage
// console.log(convertToMapWithIds(bhksData));

const staticData = {
  bhksData,
  businessTypes,
  isFurnished,
  roomSharing,
  gender,
  propertyStatuses,
  hiddenFromFieldWorker,
  isForSelling,
  hiddenFromViewer,
  convertToMapWithIds,
};
export default staticData;
