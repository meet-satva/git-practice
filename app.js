document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("open").addEventListener("click", () => {
      document.getElementById("add-cust-form").style.display = "block";
    });
  
    document.getElementById("cancel").addEventListener("click", () => {
      document.getElementById("add-cust-form").style.display = "none";
    });
   console.log("hello world");
  });
  