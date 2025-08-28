/* eslint-disable func-names */
const Router = require("koa-router");
// const apiAuth = require('../middlewares/apiAuth');

const router = new Router({
  prefix: "/v1",
});

const mediaRouter = require("./media/mediaRouter");

router.use(mediaRouter.routes());
module.exports = function (app) {
  // app.use(apiAuth);
  app.use(router.routes());
  app.use(router.allowedMethods());
};
