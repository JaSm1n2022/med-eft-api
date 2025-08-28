exports.signUpSchema = {
  email: { type: "email", optional: false, empty: false },
  firstName: { type: "string", optional: false, empty: false },
  lastName: { type: "string", optional: false, empty: false },
  password: {
    type: "string",
    optional: false,
    empty: false,
    pattern: "^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$",
  },
};

const profileEditSchema = {
  email: { type: "email", optional: true, empty: false },
  firstName: { type: "string", optional: true, empty: false },
  lastName: { type: "string", optional: true, empty: false },
  phone: { type: "string", optional: true, empty: true },
};
exports.profileEditSchema = profileEditSchema;

const propertyBaseSchema = {
  name: { type: "string", optional: false, empty: false },
  address: { type: "string", optional: false, empty: false },
  image: { type: "string", optional: false, empty: true },
};

exports.propertyBaseSchema = propertyBaseSchema;

exports.propertyEditableSchema = {
  name: {
    type: "string",
    optional: true,
    empty: false,
    min: 3,
  },
  address: {
    type: "string",
    optional: true,
    empty: false,
    min: 3,
  },
  image: { type: "string", optional: true, empty: true },
};

exports.propertyEditableWithCountSchema = {
  name: {
    type: "string",
    optional: true,
    empty: false,
    min: 3,
  },
  address: {
    type: "string",
    optional: true,
    empty: false,
    min: 3,
  },
  tenantsCount: {
    type: "number",
    optional: true,
    empty: false,
    positive: true,
  },
  image: { type: "string", optional: true, empty: true },
};

exports.suggestionToAddPropertyRequestSchema = {
  reciever: { type: "string", optional: false, empty: false },
  address: { type: "string", optional: false, empty: false },
  sender: { type: "string", optional: false, empty: false },
};

exports.idSchema = {
  id: {
    type: "string",
    optional: false,
    empty: false,
  },
};

const unitBaseSchema = {
  name: { type: "string", optional: false, empty: false },
  bathrooms: {
    type: "number",
    optional: false,
    empty: false,
    positive: true,
  },
  bedrooms: {
    type: "number",
    optional: false,
    empty: false,
    positive: true,
  },
  area: {
    type: "number",
    optional: false,
    empty: false,
    positive: true,
  },
};

exports.unitBaseSchema = unitBaseSchema;

exports.addUnitsRequestBodySchema = {
  propertyId: { type: "string", optional: false, empty: false },
  units: {
    type: "array",
    items: {
      type: "object",
      props: unitBaseSchema,
    },
  },
};

exports.upsertUnitsRequestBodySchema = {
  propertyId: { type: "string", optional: false, empty: false },
  added_units: {
    type: "array",
    items: {
      type: "object",
      props: unitBaseSchema,
    },
  },
  updated_units: {
    type: "array",
    items: {
      type: "object",
      props: {
        id: { type: "string", optional: false, empty: false },
        ...unitBaseSchema,
      },
    },
  },
};

exports.updateUnitRequestSchema = {
  name: { type: "string", optional: true, empty: false },
  bathrooms: {
    type: "number",
    optional: true,
    empty: false,
    positive: true,
  },
  bedrooms: {
    type: "number",
    optional: true,
    empty: false,
    positive: true,
  },
  area: {
    type: "number",
    optional: true,
    empty: false,
    positive: true,
  },
};

exports.leaseBaseSchema = {
  endDate: { type: "string", optional: true, empty: true },
  startDate: { type: "string", optional: false, empty: false },
  monthlyRent: {
    type: "number",
    optional: false,
    empty: false,
    positive: true,
  },
  deposit: {
    type: "number",
    optional: false,
    empty: false,
    positive: true,
  },
};

exports.leaseUpdateSchema = {
  endDate: { type: "string", optional: true, empty: false },
  startDate: { type: "string", optional: true, empty: false },
  monthlyRent: {
    type: "number",
    optional: false,
    empty: false,
    positive: true,
  },
  deposit: {
    type: "number",
    optional: false,
    empty: false,
    positive: true,
  },
};

exports.tenantInvitationSchema = {
  tenants: {
    type: "array",
    empty: false,
    items: {
      type: "object",
      props: {
        email: {
          type: "string",
          optional: false,
          min: 7,
          empty: false,
        },
        fullName: {
          type: "string",
          optional: false,
          min: 3,
          empty: false,
        },
      },
    },
  },
};

exports.onBoardSchema = {
  phone: {
    type: "string",
    optional: false,
    empty: false,
  },
  dob: {
    type: "string",
    optional: false,
    empty: false,
  },
  categories: {
    type: "array",
    optional: false,
    empty: false,
  },
};

exports.propertyAddRequestBodySchema = {
  ...propertyBaseSchema,
  units: {
    type: "array",
    items: {
      type: "object",
      props: unitBaseSchema,
    },
  },
};

const getAllRequestQueryBaseSchema = {
  offset: {
    type: "string",
    optional: true,
    empty: false,
  },
  limit: {
    type: "string",
    optional: true,
    empty: false,
  },
};

exports.getAllRequestQueryBaseSchema = getAllRequestQueryBaseSchema;

const taskBaseSchema = {
  name: { type: "string", optional: false, empty: false },
  description: { type: "string", optional: false, empty: false },
  points: { type: "number", optional: false, empty: false },
};

exports.taskBaseSchema = taskBaseSchema;

const taskEditableBaseSchema = {
  name: { type: "string", optional: true, empty: false },
  description: { type: "string", optional: true, empty: false },
  points: { type: "number", optional: true, empty: false },
};

exports.taskEditableBaseSchema = taskEditableBaseSchema;

const pollBaseSchema = {
  question: { type: "string", optional: true, empty: true },
  multipleSelect: { type: "boolean", optional: true, empty: true },
};

exports.pollBaseSchema = pollBaseSchema;

const pollEditableBaseSchema = {
  question: { type: "string", optional: true, empty: false },
  multipleSelect: { type: "boolean", optional: true, empty: false },
  options: {
    type: "array",
    optional: true,
    empty: false,
    items: {
      type: "object",
      empty: false,
    },
  },
  addProperties: {
    type: "array",
    optional: true,
    empty: true,
    items: {
      type: "string",
    },
  },
  deleteProperties: {
    type: "array",
    optional: true,
    empty: true,
    items: {
      type: "string",
    },
  },
};

exports.pollEditableBaseSchema = pollEditableBaseSchema;

const pollReactionBaseSchema = {
  answer: { type: "array", optional: false, empty: false },
};

exports.pollReactionBaseSchema = pollReactionBaseSchema;

exports.colleagueInvitationBodySchema = {
  properties: {
    type: "array",
    empty: false,
    items: {
      type: "string",
    },
  },
  colleague: {
    type: "object",
    props: {
      email: {
        type: "string",
        optional: false,
        min: 7,
        empty: false,
      },
      fullName: {
        type: "string",
        optional: false,
        min: 3,
        empty: false,
      },
      phone: {
        type: "string",
        optional: false,
        min: 3,
        empty: false,
      },
      role: {
        type: "string",
        optional: false,
        min: 3,
        empty: false,
      },
    },
  },
};

exports.updateRewardCategoriesSchema = {
  categories: {
    type: "array",
    optional: false,
    empty: false,
  },
};

exports.updateSettingsSchema = {
  firstName: { type: "string", optional: true, empty: false },
  lastName: { type: "string", optional: true, empty: false },
  avatar: { type: "string", optional: true, empty: true },
  phone: { type: "string", optional: true, empty: true },
  dob: { type: "string", optional: true, empty: true },
  gender: { type: "string", optional: true, empty: true },
  residenceHistory: { type: "array", optional: true, empty: true },
  jobDescription: { type: "object", optional: true, empty: true },
};

exports.addBrandSchema = {
  name: { type: "string", optional: false, empty: false },
  image: { type: "string", optional: false, empty: false },
  website: { type: "string", optional: false, empty: false },
  description: { type: "string", optional: false, empty: false },
  categoryId: { type: "string", optional: false, empty: false },
};

exports.addRewardSchema = {
  offer: { type: "string", optional: false, empty: false },
  points: { type: "number", optional: false, empty: false },
  tier: { type: "number", optional: false, empty: false },
  saving: { type: "number", optional: true, empty: false },
  terms: { type: "string", optional: false, empty: false },
  details: { type: "string", optional: false, empty: false },
  brandId: { type: "string", optional: false, empty: false },
  expirationDate: { type: "string", optional: false, empty: false },
};

exports.editRewardSchema = {
  offer: { type: "string", optional: true, empty: false },
  points: { type: "number", optional: true, empty: false },
  tier: { type: "number", optional: true, empty: false },
  saving: { type: "number", optional: true, empty: false },
  terms: { type: "string", optional: true, empty: false },
  details: { type: "string", optional: true, empty: false },
  brandId: { type: "string", optional: true, empty: false },
  expirationDate: { type: "string", optional: true, empty: false },
};

exports.manageRewardSchema = {
  rewardCodes: { type: "array", optional: true, empty: true },
  propertyRewards: { type: "array", optional: true, empty: false },
};

exports.addToWalletSchema = {
  rewardId: { type: "uuid", optional: false, empty: false },
};
