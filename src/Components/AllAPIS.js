import axios from "axios";

//user info
export async function GetUserInfo(user, userId) {
  let x;
  if (user == "user") {
    x = `http://localhost:5000/${user}/get_profile/${userId}`;
  } else {
    x = `http://localhost:5000/${user}/profile/${userId}`;
  }

  try {
    let response = await axios.get(x);
    if (user == "user") {
      return response.data.data[0];
    } else {
      return response.data;
    }
  } catch (err) {
    return err.data;
  }
}
export async function UpdateUserInfo(values) {
  try {
    let response = await axios.put(
      `http://localhost:5000/user/update_profile`,
      values,
    );
    return response.data;
  } catch (err) {
    return err.data;
  }
}

//register
export async function RegisterUser(user, values) {
  try {
    let response = await axios.post(
      `http://localhost:5000/auth${user}/register`,
      values,
    );
    return response.data;
  } catch (err) {
    return err.data;
  }
}

export async function LoginedUser(user, values) {
  try {
    let response = await axios.post(
      `http://localhost:5000/auth${user}/login`,
      values,
    );
    return response.data;
  } catch (err) {
    return err.data;
  }
}
export async function SearchMedicine(x) {
  try {
    let response = await axios.get(
      `http://localhost:5000/user/home/search?input=${x}`,
    );
    return response.data.data;
  } catch (err) {
    console.log(err);
  }
}
export async function GetDataPharmacy(x) {
  try {
    const response = await axios.get(
      `http://localhost:5000/pharmacy/profile/${x}`,
    );

    return response.data;
  } catch (err) {
    console.log(err);
  }
}
export async function CreateAComment(x) {
  try {
    const response = await axios.post("http://localhost:5000/user/comment", x);

    return response.data;
  } catch (err) {
    console.log(err);
  }
}
export async function DeleteAComment(commId, x) {
  try {
    const response = await axios.delete(
      `http://localhost:5000/user/comment/${commId}`,
      { data: x },
    );

    return response.data;
  } catch (err) {
    console.log(err);
  }
}
export async function UpdateAComment(id, x) {
  try {
    const response = await axios.put(
      `http://localhost:5000/user/comment/${id}`,
      x,
    );

    return response.data;
  } catch (err) {
    console.log(err);
  }
}

export async function GetUserMedicine(x) {
  try {
    const response = await axios.get(
      `http://localhost:5000/user/medicine/${x}`,
    );

    return response.data.data;
  } catch (err) {
    console.log(err);
  }
}
export async function AddMedInProfile(x) {
  try {
    const response = await axios.post(
      `http://localhost:5000/user/medicine/${x.user_id}`,
      x,
    );
    console.log(response.data);
    return response.data;
  } catch (err) {
    console.log(err);
  }
}
export async function ChangeStatus(x) {
  try {
    const response = await axios.patch(
      `http://localhost:5000/user/medicine_status`,
      x,
    );

    return response.data;
  } catch (err) {
    console.log(err);
  }
}
export async function DeleteMedicine(id, x) {
  try {
    const response = await axios.delete(
      `http://localhost:5000/user/medicine/${id}`,
      { data: x },
    );

    return response.data;
  } catch (err) {
    console.log(err);
  }
}

//orders

export async function GetAllOrders(x) {
  try {
    const response = await axios.get(
      `http://localhost:5000/order/get_orders/${x}`,
    );

    return response.data;
  } catch (err) {
    console.log(err);
  }
}

// Disease
export async function GetAllDisease(x) {
  try {
    const response = await axios.get(`http://localhost:5000/user/disease/${x}`);

    return response.data.data;
  } catch (err) {
    console.log(err);
  }
}
export async function CreateDisease(x) {
  try {
    const response = await axios.post(`http://localhost:5000/user/disease`, x);

    return response.data.message;
  } catch (err) {
    console.log(err);
  }
}
export async function DeleteDisease(x) {
  try {
    const response = await axios.delete(`http://localhost:5000/user/disease`, {
      data: x, // 👈 THIS is the important part
    });

    return response.data;
  } catch (err) {
    console.log(err);
  }
}
