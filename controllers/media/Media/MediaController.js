/* eslint-disable camelcase */
/* eslint-disable no-console */
const { MediaServices } = require("../../../services");

class MediaController {
  static async writeExcel(sheet) {
    try {
      const result = await MediaServices.writeExcel(sheet);
      return result;
    } catch (err) {
      throw err;
    }
  }

  static async parseMedicaid(ims) {
    try {
      const result = await MediaServices.parseMedicaid(ims);
      return result;
    } catch (err) {
      throw err;
    }
  }

  static async parseMedicare(ims) {
    try {
      const result = await MediaServices.parseMedicare(ims);
      return result;
    } catch (err) {
      throw err;
    }
  }
}

module.exports = MediaController;
