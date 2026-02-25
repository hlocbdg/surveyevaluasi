<script>
document.addEventListener("DOMContentLoaded", function () {

  // LOGIN
  function login() {
    const nama = document.getElementById("namaPeserta").value.trim();
    if (!nama) {
      alert("Nama peserta wajib diisi");
      return;
    }

    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("formPage").classList.remove("hidden");

    document.getElementById("pesertaNama").innerText = nama;
    document.getElementById("namaHidden").value = nama;
  }

  window.login = login;

  const pengajarLain = document.getElementById("pengajarLain");

  // RADIO CHANGE
  document.querySelectorAll("input[name='pengajar']").forEach((radio) => {
    radio.addEventListener("change", function () {

      if (this.value === "LAINNYA") {

        pengajarLain.readOnly = false;
        pengajarLain.classList.remove("readonly-input");
        pengajarLain.focus();

      } else {

        pengajarLain.value = "";
        pengajarLain.readOnly = true;
        pengajarLain.classList.add("readonly-input");

      }

    });
  });

  // VALIDASI SUBMIT
  document.getElementById("evaluasiForm")
    .addEventListener("submit", function (event) {

      const pengajar = document.querySelector("input[name='pengajar']:checked");

      if (!pengajar) {
        alert("Pilih nama pengajar");
        event.preventDefault();
        return;
      }

      if (pengajar.value === "LAINNYA") {

        if (!pengajarLain.value.trim()) {
          alert("Isi nama pengajar lain");
          event.preventDefault();
          return;
        }

        document.getElementById("pengajarHidden").value = pengajarLain.value;

      } else {

        document.getElementById("pengajarHidden").value = pengajar.value;

      }

    });

});
</script>
