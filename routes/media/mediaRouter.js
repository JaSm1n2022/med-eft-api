/* eslint-disable no-console */
const Router = require("koa-router");
const { MediaController } = require("../../controllers/media");
const { globalAuth } = require("../../middlewares/Auth");

const router = new Router({
  prefix: "/media",
});

router.post("/excel/write", globalAuth.asRole([]), async (ctx) => {
  const sheet = ctx.request.body.payload;

  const result = await MediaController.writeExcel(sheet);
  return ctx.ok(result);
});
router.post("/medicaid", async (ctx) => {
  const ims = ctx.request.body;
  const result = await MediaController.parseMedicaid(ims);
  return ctx.ok(result);
});

router.post("/medicare", async (ctx) => {
  const ims = ctx.request.body;
  const result = await MediaController.parseMedicare(ims);
  return ctx.ok(result);
});

module.exports = router;
