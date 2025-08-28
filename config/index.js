const envConfigs = require("dotenv");

envConfigs.config({ path: `${__dirname}/../.env` });

const elkLogging = process.env.ELK_LOGGING;

const dbConfig = {
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  dialect: process.env.DB_DIALECT,
  logging: Boolean(parseInt(process.env.DB_LOGGING, 10)) || false,
};

const mongooseConfig = {
  host: process.env.MONGODB_URL,
};
const serverConfig = {
  host: process.env.HOST,
  port: process.env.PORT || 3001,
};

const authConfig = {
  apiAuthSecretKey: process.env.API_KEY,
  authTokenSecret: process.env.AUTHORIZATION_TOKEN_SECRET || "LOCAL_SECRET_KEY",
  resetPasswordTokenSecret:
    process.env.RESETPASSWORD_TOKEN_SECRET || "EMAIL_SECRET_KEY",
};

const awsConfig = {
  s3: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    Bucket: process.env.AWS_BUCKET_NAME, // 'images-dev.sensortransport',
    region: "us-east-2",
    ACL: "public-read",
    BucketFolder: "images",
    contentType: "binary/octet-stream",
  },
  allowedExtensions: [
    "gif",
    "jpeg",
    "jpg",
    "svg",
    "png",
    "pdf",
    "doc",
    "docx",
    "xls",
    "xlsx",
  ],
  rootFolders: {
    gif: "images",
    jpeg: "images",
    jpg: "images",
    svg: "images",
    png: "images",
    pdf: "documents",
    doc: "documents",
    docx: "documents",
    xls: "documents",
    xlsx: "documents",
  },
  contentTypes: {
    gif: "image/gif",
    jpeg: "image/jpeg",
    jpg: "image/jpeg",
    svg: "image/svg+xml",
    png: "image/png",
    pdf: "application/pdf",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    xls: "application/vnd.ms-excel",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  },
};

const mailerConfig = {
  SENDGRID_API_KEY: process.env.SENDGRID_API_KEY,
};

const whiteList = process.env.CORS_WHITE_LIST;
module.exports.logLevel = "info";
module.exports = {
  AUTHORIZATION_TOKEN_SECRET:
    process.env.AUTHORIZATION_TOKEN_SECRET || "LOCAL_SECRET_KEY",
  RESETPASSWORD_TOKEN_SECRET:
    process.env.RESETPASSWORD_TOKEN_SECRET || "EMAIL_SECRET_KEY",
  mailerConfig,
  serverConfig,
  elkLogging,
  authConfig,
  awsConfig,
  whiteList,
  dbConfig,
  mongooseConfig,
};
module.exports.geocoderOptions = {
  provider: "google",
  httpAdapter: "https", // Default - Optional depending on the providers
  // apiKey: 'AIzaSyCGHTRXw5MOkL-MuPY4SLpYfBIzRo_fIu0', // for Mapquest, OpenCage, Google Premier
  // apiKey: 'AIzaSyDKx_un5pBBYkgwfSlzRKJQSKQSuZ1y364', // for Mapquest, OpenCage, Google Premier
  apiKey: process.env.GOOGLE_MAP_API_KEY_AGM_CORE,
  formatter: null, // 'gpx', 'string', ...
};
