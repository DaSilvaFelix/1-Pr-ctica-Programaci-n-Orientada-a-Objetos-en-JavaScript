class CuentaBancaria {
  #saldo;
  titular;

  setTitular(titular) {
    this.titular = titular;
  }

  setSaldo(saldo) {
    if (saldo >= 0) {
      this.#saldo = saldo;
    } else {
      console.log("El saldo no puede ser negativo");
    }
  }

  getSaldo() {
    console.log(this.#saldo);
  }
}

const client = new CuentaBancaria();
client.setTitular("Juan Perez");
client.setSaldo(1000);
client.getSaldo();

console.log(client);
