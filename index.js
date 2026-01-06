import { formatTanggal } from "./mod/format.js";
import { createInterface } from "readline/promises";
import { stdin, stdout } from "process";

const rl = createInterface({
  input: stdin,
  output: stdout,
});

async function konversiTanggal (){
  const inputTanggal = await rl.question("Masukan Tanggal : ");
  formatTanggal(inputTanggal);
  rl.close();
};

konversiTanggal();