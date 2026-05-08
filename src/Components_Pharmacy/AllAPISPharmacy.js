import axios from "axios";

export async function GetAll_MedicinePharmacy(x) {
  try {
    const response = await axios.get(
      `http://localhost:5000/pharmacy/getall_medcine/${x}`,
    );

    return response.data.msg;
  } catch (err) {
    console.log(err);
  }
}
export async function createMedicine(x) {
  try {
    const response = await axios.post(
      `http://localhost:5000/pharmacy/newMedicine`,
      x,
    );

    return response.data;
  } catch (err) {
    console.log(err);
  }
}
 


