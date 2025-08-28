const fs = require('fs');
const pdfParse = require('pdf-parse');
module.exports.writeExcel = async function (sheet) {
  return new Promise((resolve) => {
    resolve(sheet);
    /*
    console.log('[data]',JSON.stringify(report));
    const fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
    const fileExtension = '.xlsx';
    let fileName = 'shipment_data_batch' + '_' + new Date().getTime();

    const ws = XLSX.utils.json_to_sheet(report);
    console.log('[ws]',ws);
    const wb = { Sheets: { 'data': ws }, SheetNames: ['data'] };
    const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    console.log('[data to stream 1]',JSON.stringify(excelBuffer));
    const data =Buffer.from([excelBuffer], { type: fileType });
   console.log('[data to stream 2]',JSON.stringify(data));
    FileSaver.saveAs(data, fileName + fileExtension);
    resolve(true);
    */
  });
};
module.exports.parseMedicaid = async function (ims) {
  return new Promise(async (resolve) => {
    
    const buffer = fs.readFileSync('/Users/nargelmac/Documents/Dropbox/ims/medicaid/'+ims.filename);
    
    try {
        const data = await pdfParse(buffer);
        //console.log('data',data);
        resolve(data);
    }catch(err){
        throw new Error(err);
    }
  
  });
};

module.exports.parseMedicare = async function (ims) {
  return new Promise(async (resolve) => {
    console.log('[data]',ims);
    const buffer = fs.readFileSync('/Users/nargelmac/Documents/Dropbox/ims/medicare/'+ims.filename);
    
    try {
        const data = await pdfParse(buffer);
       // console.log('[data medicare]',data);
        resolve(data);
    }catch(err){
        throw new Error(err);
    }
  
  });
};

