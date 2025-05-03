function validar() {
    const a = parseFloat(document.getElementById("numeroA").value);
    const b = parseFloat(document.getElementById("numeroB").value);

    if (b > a) {
        alert("Formulário válido!");
        return true;
    } else {
        alert("Número B deve ser maior que número A.");
        return false;
    }
    }