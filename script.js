function hitung(operasi) {
  let angka1 = parseFloat(document.getElementById("angka1").value);
  let angka2 = parseFloat(document.getElementById("angka2").value);
  let hasil = 0;

  // Validasi input
  if (isNaN(angka1) || isNaN(angka2)) {
    document.getElementById("hasil").innerText = "Input tidak valid!";
    return;
  }

  // Logika operasi
  switch (operasi) {
    case '+':
      hasil = angka1 + angka2;
      break;
    case '-':
      hasil = angka1 - angka2;
      break;
    case '*':
      hasil = angka1 * angka2;
      break;
    case '/':
      if (angka2 === 0) {
        document.getElementById("hasil").innerText = "Error: Pembagian dengan nol!";
        return;
      }
      hasil = angka1 / angka2;
      break;
  }

  // Tampilkan hasil
  document.getElementById("hasil").innerText = hasil;
}
