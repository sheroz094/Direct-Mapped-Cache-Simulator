let cache = [null, null, null, null, null, null, null, null];


function calcAddress() {
  let address = document.getElementById("address").value;
  let index = address % 8;
  let tag = Math.floor(address / 8);

  // Input validation

  if (address === "") {
    alert("Address Field is Empty. Please Enter Valid Address.");
    return;
  } 
  
  else if (address < 0 || address > 255) {
    alert("Invalid Address 🤬 !!! Try Again 😊");
  } 
  
  else {
    document.getElementById("index").innerHTML = index;
    document.getElementById("tag").innerHTML = tag;
    document.getElementById("result").innerHTML = address;

    // Table functionality and HIT, MISS counts

    if (cache[index] === null) {
      document.getElementById("tag" + index).innerHTML = tag;
      document.getElementById("data" + index).innerHTML = "MISS";
      document.getElementById("valid" + index).innerHTML = 1;
      cache[index] = tag;
    } 
    
    else if (cache[index] === tag) {
      document.getElementById("data" + index).innerHTML = "HIT";
    } 
    
    else {
      document.getElementById("tag" + index).innerHTML = tag;
      document.getElementById("data" + index).innerHTML = "MISS";
      cache[index] = tag;
    }
  }
