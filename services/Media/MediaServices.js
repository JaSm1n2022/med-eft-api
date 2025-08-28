/* eslint-disable no-restricted-syntax */
/* eslint-disable camelcase */
/* eslint-disable no-console */

const { MediaHandler } = require("../../data/handlers");
const {
  captureReport,
  getMedicaidMemberDenied,
  getMedicareMemberDenied,
  getMedicaidMemberPaid,
  getMedicareMemberPaid,
  getServicesV2,
  getMedicareTotalRemittance,
  getMedicarePayments,
  getAdjustment,
  getRemittanceSummary,
} = require("../../utils/helperImsParser");

class MediaService {
  static async writeExcel(sheet) {
    console.log("[sheets]", sheet);
    const { data } = sheet;
    const resp = await MediaHandler.writeExcel(data);

    return resp;
  }

  static async parseMedicaid(ims) {
    const resp = await MediaHandler.parseMedicaid(ims);
    if (resp) {
      const data = JSON.stringify(resp); // .replace(/\\n/g, "");;
      const adjustmentServiceInfo = getAdjustment(data);
      console.log(
        "[adjustmentServiceInfp",
        JSON.stringify(adjustmentServiceInfo)
      );
      const medicaidMemberClaimDeniedServiceInfo =
        getMedicaidMemberDenied(data);
      const medicareMemberClaimDeniedServiceInfo =
        getMedicareMemberDenied(data);
      const medicaidMemberClaimPaidServiceInfo = getMedicaidMemberPaid(data);
      const medicareMemberClaimPaidServiceInfo = getMedicareMemberPaid(data);

      const medicaidPaid = captureReport(
        data,
        "TOTAL PROFESSIONAL SERVICE CLAIMS PAID:",
        "1REPORT:",
        3
      );
      const medicaidDenied = captureReport(
        data,
        "TOTAL PROFESSIONAL SERVICE CLAIMS DENIED:",
        "1REPORT:",
        0
      );
      const medicareDenied = captureReport(
        data,
        "TOTAL MEDICARE CROSSOVER PROFESSIONAL SERVICE CLAIMS DENIED:",
        "1REPORT:",
        8
      );
      const medicarePaid = captureReport(
        data,
        "TOTAL MEDICARE CROSSOVER PROFESSIONAL SERVICE CLAIMS PAID:",
        "1REPORT:",
        6
      );
      const netPayment = captureReport(data, "NET PAYMENT", "1REPORT:", 0);
      const totalNbrClaimPayments = captureReport(
        data,
        "TOTAL CLAIMS PAYMENTS",
        "CLAIMS DENIED",
        0
      );
      const totalNbrClaimsDenied = captureReport(
        data,
        "CLAIMS DENIED",
        "EARNINGS DATA",
        0
      );
      const totalNbrAdj = captureReport(
        data,
        "TOTAL PROFESSIONAL SERVICE CLAIMS ADJ:",
        "REPORT",
        1
      );

      const serviceSummary = getServicesV2(
        medicaidMemberClaimDeniedServiceInfo,
        medicareMemberClaimDeniedServiceInfo,
        medicaidMemberClaimPaidServiceInfo,
        medicareMemberClaimPaidServiceInfo
      );
      const remittance = getRemittanceSummary(data);
      let totalDeniedAmount = 0;
      if (medicaidDenied && medicaidDenied.amount) {
        totalDeniedAmount = parseFloat(medicaidDenied.amount.replace(/,/g, ""));
      }
      if (medicareDenied && medicareDenied.amount) {
        totalDeniedAmount += parseFloat(medicareDenied.amount);
      }
      console.log("[Remiitance]", remittance);
      const result = {
        medicaid: {
          paid: medicaidPaid,
          denied: medicaidDenied,
        },
        medicare: {
          paid: medicarePaid,
          denied: medicareDenied,
        },
        netPayment,
        deniedAmount: { amount: totalDeniedAmount },
        totalNumber: {
          payments: totalNbrClaimPayments,
          denied: totalNbrClaimsDenied,
          adjustment: totalNbrAdj,
        },
        services: serviceSummary,
        medicaidDeniedClaimService: medicaidMemberClaimDeniedServiceInfo,
        medicareDeniedClaimService: medicareMemberClaimDeniedServiceInfo,
        medicaidPaidClaimService: medicaidMemberClaimPaidServiceInfo,
        medicarePaidClaimService: medicareMemberClaimPaidServiceInfo,
        adjustmentService: adjustmentServiceInfo,
        remittance,
      };
      return { data: result, msg: "success" };
    }
    return { data: {}, msg: "success" };
  }

  static async parseMedicare(ims) {
    const resp = await MediaHandler.parseMedicare(ims);
    if (resp) {
      const data = JSON.stringify(resp); // .replace(/\\n/g, "");;
      const payments = getMedicarePayments(data);
      const medicareSummary = getMedicareTotalRemittance(data);
      console.log("[payments]", payments);
      console.log("[medicare Summary]", medicareSummary);
      const serviceSummary = [];
      for (const [key, value] of payments.services) {
        serviceSummary.push({
          service: key,
          cnt: value,
        });
      }
      const result = {
        summary: medicareSummary,
        payments: payments.details,
        serviceSummary,
      };
      return { data: result, msg: "success" };
    }
    return { data: {}, msg: "success" };
  }
}

module.exports = MediaService;
