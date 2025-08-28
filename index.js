/*
 * ############## DEPENDENCIES ##############
 * */
require("dotenv-safe").config();
const Koa = require("koa");
const mongoose = require("mongoose");
const serve = require("koa-static");
const restify = require("./middlewares/index");
const { App } = require("./modules/initializators");
const { serverConfig, mongooseConfig } = require("./config");
const verifyCorsOrigin = require("./utils/verifyCorsOrigin");

// application instances
const app = new Koa();
/*
app.proxy = true;
*/

const server = new App({
  app,
});

/**
 * ############## MIDDLEWARES ##############
 */

app.use(
  require("@koa/cors")({
    otigin: verifyCorsOrigin,
  })
);

app.use(serve("./front"));
app.use(restify());

/**
 * ############## ROUTES ##############
 */
require("./routes")(app);

/**
 * ############## RUN SERVER ##############
 */
const { port } = serverConfig;
const { host } = mongooseConfig;
/*
mongoose.Promise = global.Promise;
mongoose.connect(host, { useMongoClient: true });

// On Connection
mongoose.connection.on('connected', () => {
  console.log(`Connected to database ${host}`);
});

// On Error
mongoose.connection.on('error', (err) => {
  console.error(`Database error: ${host}`, err);
});

*/
if (process.env.NODE_ENV === "production") {
  server.run({ port }).catch((err) => {
    console.error(err);
  });
} else {
  server.run({ port }).catch((err) => {
    console.error(err);
  });
}
