// Menambahkan nilai ke tampilan hasil
function tambahKeHasil(nilai) {
  document.getElementById("hasil").value += nilai;
}

// Menghapus semua isi hasil
function hapusHasil() {
  document.getElementById("hasil").value = "";
}

// Menghitung ekspresi matematika
function hitungHasil() {
  const bidangHasil = document.getElementById("hasil");
  try {
    bidangHasil.value = eval(bidangHasil.value);
  } catch (error) {
    bidangHasil.value = "Error";
  }
}

// Event keyboard
document.addEventListener("keydown", function (event) {
  if (event.key >= "0" && event.key <= "9") {
    event.preventDefault();
    tambahKeHasil(event.key);
  } else if (event.key === ".") {
    event.preventDefault();
    tambahKeHasil(".");
  } else if (event.key === "+") {
    event.preventDefault();
    tambahKeHasil("+");
  } else if (event.key === "-") {
    event.preventDefault();
    tambahKeHasil("-");
  } else if (event.key === "*") {
    event.preventDefault();
    tambahKeHasil("*");
  } else if (event.key === "/") {
    event.preventDefault();
    tambahKeHasil("/");
  } else if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    hitungHasil();
  } else if (event.key === "Escape" || event.key === "c" || event.key === "C") {
    event.preventDefault();
    hapusHasil();
  } else if (event.key === "Backspace") {
    event.preventDefault();
    let bidangHasil = document.getElementById("hasil");
    bidangHasil.value = bidangHasil.value.slice(0, -1);
  }
});
