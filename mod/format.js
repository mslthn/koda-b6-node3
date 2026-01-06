import moment from "moment";

export function formatTanggal(tgl){
  let datetime = moment(tgl, "DD-MM-YYYY", true);
  let formatResult = moment(datetime).format("DD/MM/YYYY");
  if (datetime.isValid()){
    console.log("Hasil format    :", formatResult);
  } else {
    console.log("Format tanggal tidak valid");
  }
}