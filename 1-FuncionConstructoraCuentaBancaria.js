function CuentaBancaria(titular, saldoInicial) {
  this.titular = titular;
  this.saldo = saldoInicial;
}

const prototype = {
  depositar(monto) {
    this.saldo += monto;
  },

  extraer(monto) {
    if (monto <= this.saldo) {
      this.saldo -= monto;
    } else {
      console.log("Fondos insuficientes");
    }
  },

  consultarSaldo() {
    console.log(`Saldo actual: ${this.saldo}`);
  },
};

CuentaBancaria.prototype = prototype;

// ? Ejemplo de uso

const cuenta1 = new CuentaBancaria("Juan Perez", 1000);
cuenta1.depositar(500);
cuenta1.consultarSaldo();

console.log(cuenta1);
